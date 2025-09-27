// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use tauri::Manager;

#[tauri::command]
fn count(number: i32) -> i32 {
    number + 1
}

#[tauri::command]
fn show_import_window(app: tauri::AppHandle) -> Result<(), String> {
    let window = app.get_webview_window("import").ok_or("Import window not found")?;
    window.show().map_err(|e| e.to_string())?;
    window.set_focus().map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let main_webview_url = tauri::WebviewUrl::App("index.html".into());
            let import_webview_url = tauri::WebviewUrl::App("import.html".into());
            let main_window = tauri::WebviewWindowBuilder::new(app, "main", main_webview_url)
                .title("Atlatl")
                .build()?;
            let _import_window = tauri::WebviewWindowBuilder::new(app, "import", import_webview_url)
                .title("Atlatl - Import")
                .visible(false)
                .build()?;
            main_window.show()?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![count, show_import_window])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
