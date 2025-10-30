from flask import Flask, render_template, jsonify, url_for

app = Flask(__name__)

# 模擬一個歌曲資料庫
# 確保 'filename' 對應到 'static/music/' 資料夾中的檔案
SONG_LIST = [
    {
        "id": 1,
        "title": "範例歌曲一號",
        "artist": "演出者A",
        "filename": "song1.mp3"
    },
    {
        "id": 2,
        "title": "範例歌曲二號",
        "artist": "演出者B",
        "filename": "song2.mp3"
    },
    {
        "id": 3,
        "title": "範例歌曲三號",
        "artist": "演出者C",
        "filename": "song3.mp3"
    }
]

@app.route('/')
def index():
    """
    提供播放器的主頁面 (index.html)。
    """
    return render_template('index.html')

@app.route('/api/songs')
def get_songs():
    """
    提供歌曲清單的 API。
    我們會為每個歌曲檔案產生完整的 URL。
    """
    # 使用 url_for 來產生每個音樂檔案的正確 URL
    # 這樣可以確保路徑永遠是正確的，即使你改變了 static 資料夾的設定
    songs_with_urls = []
    for song in SONG_LIST:
        song_data = song.copy() # 複製一份，避免修改到原始 SONG_LIST
        song_data['url'] = url_for('static', filename=f'music/{song["filename"]}')
        songs_with_urls.append(song_data)
        
    return jsonify(songs_with_urls)

if __name__ == '__main__':
    # debug=True 讓你在修改程式碼後，伺服器會自動重啟
    app.run(debug=True)