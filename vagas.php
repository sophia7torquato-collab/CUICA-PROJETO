<?php
/**
 * Cuíca — Endpoint simples para salvar e listar vagas indicadas pela comunidade
 * na hospedagem compartilhada da HostGator (sem banco de dados externo).
 */
declare(strict_types=1);

date_default_timezone_set('America/Sao_Paulo');

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

$ARQUIVO = __DIR__ . '/vagas.json';
$LIMITE_ITENS = 500;
$CATEGORIAS_VALIDAS = [
  'remoto',
  'flexivel',
  'banco-de-talentos',
  'afirmativa-mulheres',
  'capacitacao',
  'voluntariado',
  'apoio-psicologico',
];

function responder(array $dados, int $status = 200): void {
  http_response_code($status);
  echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

function cortar(string $texto, int $max): string {
  $limpo = trim($texto);
  if (function_exists('mb_substr')) {
    return mb_substr($limpo, 0, $max, 'UTF-8');
  }
  return substr($limpo, 0, $max);
}

function lerVagas(string $arquivo): array {
  if (!is_file($arquivo)) {
    return [];
  }
  $fp = @fopen($arquivo, 'rb');
  if (!$fp) {
    return [];
  }
  flock($fp, LOCK_SH);
  $conteudo = stream_get_contents($fp);
  flock($fp, LOCK_UN);
  fclose($fp);

  $lista = json_decode((string)$conteudo, true);
  return is_array($lista) ? $lista : [];
}

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($metodo === 'GET') {
  responder([
    'ok' => true,
    'itens' => lerVagas($ARQUIVO),
  ]);
}

if ($metodo === 'POST') {
  $bruto = file_get_contents('php://input');
  if ($bruto === false || strlen($bruto) > 10240) {
    responder(['ok' => false, 'erro' => 'Requisição inválida ou muito grande.'], 413);
  }

  $dados = json_decode($bruto, true);
  if (!is_array($dados)) {
    responder(['ok' => false, 'erro' => 'JSON inválido.'], 400);
  }

  $organizacao = cortar((string)($dados['organizacao'] ?? ''), 80);
  $titulo = cortar((string)($dados['titulo'] ?? ''), 120);
  $link = cortar((string)($dados['link'] ?? ''), 300);
  $modalidade = cortar((string)($dados['modalidade'] ?? 'Flexível'), 40);

  if ($organizacao === '' || $titulo === '' || !preg_match('/^https?:\/\/.+/i', $link)) {
    responder(['ok' => false, 'erro' => 'Preencha empresa, título e um link válido (https://).'], 400);
  }

  $categorias = [];
  if (isset($dados['categorias']) && is_array($dados['categorias'])) {
    foreach ($dados['categorias'] as $cat) {
      $c = trim((string)$cat);
      if (in_array($c, $CATEGORIAS_VALIDAS, true) && !in_array($c, $categorias, true)) {
        $categorias[] = $c;
      }
    }
  }

  $beneficios = [];
  if (isset($dados['beneficios']) && is_array($dados['beneficios'])) {
    foreach ($dados['beneficios'] as $ben) {
      $b = cortar((string)$ben, 60);
      if ($b !== '') {
        $beneficios[] = $b;
        if (count($beneficios) >= 6) {
          break;
        }
      }
    }
  }

  $idBruto = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($dados['id'] ?? ''));
  $id = $idBruto !== '' ? substr($idBruto, 0, 40) : ('s-' . round(microtime(true) * 1000));

  $nova = [
    'id' => $id,
    'secao' => 'oportunidades',
    'comunidade' => true,
    'organizacao' => $organizacao,
    'titulo' => $titulo,
    'link' => $link,
    'modalidade' => $modalidade !== '' ? $modalidade : 'Flexível',
    'categorias' => $categorias,
    'beneficios' => $beneficios,
    'dataCadastro' => date('Y-m-d'),
  ];

  $fp = @fopen($ARQUIVO, 'c+b');
  if (!$fp) {
    responder(['ok' => false, 'erro' => 'Não foi possível salvar no servidor.'], 500);
  }

  if (!flock($fp, LOCK_EX)) {
    fclose($fp);
    responder(['ok' => false, 'erro' => 'Servidor ocupado, tente novamente.'], 503);
  }

  rewind($fp);
  $conteudo = stream_get_contents($fp);
  $lista = json_decode((string)$conteudo, true);
  if (!is_array($lista)) {
    $lista = [];
  }

  $lista[] = $nova;
  if (count($lista) > $LIMITE_ITENS) {
    $lista = array_slice($lista, -$LIMITE_ITENS);
  }

  $json = json_encode($lista, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  ftruncate($fp, 0);
  rewind($fp);
  fwrite($fp, (string)$json);
  fflush($fp);
  flock($fp, LOCK_UN);
  fclose($fp);

  responder(['ok' => true, 'item' => $nova], 201);
}

responder(['ok' => false, 'erro' => 'Método não permitido.'], 405);
