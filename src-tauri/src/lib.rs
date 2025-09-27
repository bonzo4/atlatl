// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

#[tauri::command]
fn count(number: i32) -> i32 {
    number + 1
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![count])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
