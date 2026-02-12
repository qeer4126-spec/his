export default function handler(req, res) {
    // Получаем User-Agent (кто делает запрос)
    const userAgent = req.headers['user-agent'] || '';
    
    // Получаем параметр ID из ссылки (например ?id=1)
    const { id } = req.query;

    // --- БАЗА СКРИПТОВ ---
    const scripts = {
        "1": `print("Скрипт номер 1 загружен!")`,
        "hub": `print("Загружен крутой Hub скрипт") warn("Версия 1.0")`,
        "fly": `loadstring(game:HttpGet("https://raw.githubusercontent.com/Example/Fly/main/source.lua"))()`
    };

    // --- ПРОВЕРКА НА БРАУЗЕР ---
    // Если в заголовке есть Mozilla (браузер) или Chrome, блокируем
    // Roblox Executor обычно не шлет "Mozilla"
    if (userAgent.includes('Mozilla') || userAgent.includes('Chrome') || userAgent.includes('Safari')) {
        return res.status(403).send('Access Denied: Scripts can only be executed within Roblox.');
    }

    // --- ВЫДАЧА СКРИПТА ---
    if (scripts[id]) {
        // Отправляем как чистый текст
        return res.status(200).send(scripts[id]);
    } else {
        return res.status(404).send('-- Script not found');
    }
}
