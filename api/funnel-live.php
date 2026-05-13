<?php
/**
 * API Backend de Exemplo para o Site de Roleta Mercado Livre
 * 
 * Este arquivo é um exemplo de como implementar o backend
 * em PHP. Você pode adaptá-lo conforme necessário.
 * 
 * Endpoints:
 * - POST /api/funnel-live.php - Registrar eventos de visitantes
 * - POST /api/checkout - Processar pedidos (adicionar em outro arquivo)
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Conectar a banco de dados (exemplo com SQLite)
$db = new SQLite3(':memory:');

// Criar tabelas se não existirem
$db->exec("
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY,
        page TEXT,
        session TEXT,
        timestamp DATETIME,
        user_agent TEXT,
        ip_address TEXT
    );
    
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY,
        session TEXT,
        name TEXT,
        email TEXT,
        phone TEXT,
        cpf TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        zip TEXT,
        product TEXT,
        discount INTEGER,
        utm_source TEXT,
        utm_medium TEXT,
        utm_campaign TEXT,
        utm_content TEXT,
        utm_term TEXT,
        created_at DATETIME,
        status TEXT
    );
");

// Função para registrar eventos
function logEvent($page, $session) {
    global $db;
    
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';
    
    $stmt = $db->prepare("
        INSERT INTO events (page, session, timestamp, user_agent, ip_address)
        VALUES (:page, :session, datetime('now'), :user_agent, :ip_address)
    ");
    
    $stmt->bindValue(':page', $page, SQLITE3_TEXT);
    $stmt->bindValue(':session', $session, SQLITE3_TEXT);
    $stmt->bindValue(':user_agent', $user_agent, SQLITE3_TEXT);
    $stmt->bindValue(':ip_address', $ip, SQLITE3_TEXT);
    
    return $stmt->execute();
}

// Processar requisição
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (isset($input['page']) && isset($input['session'])) {
        // Registrar evento de visitante
        if (logEvent($input['page'], $input['session'])) {
            echo json_encode([
                'success' => true,
                'message' => 'Evento registrado com sucesso'
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Erro ao registrar evento'
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Parâmetros obrigatórios não fornecidos'
        ]);
    }
} else if ($method === 'GET') {
    // Mostrar estatísticas
    $result = $db->querySingle("SELECT COUNT(*) as count FROM events");
    echo json_encode([
        'success' => true,
        'total_visits' => $result
    ]);
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Método não permitido'
    ]);
}

$db->close();
?>
