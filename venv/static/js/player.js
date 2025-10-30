// 等待 HTML 文件完全載入後再執行
document.addEventListener('DOMContentLoaded', () => {

    // 獲取 HTML 元素
    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const playlistElement = document.getElementById('playlist');
    const songTitleElement = document.getElementById('current-song-title');
    const songArtistElement = document.getElementById('current-song-artist');

    let songs = []; // 用來儲存從 API 獲取的歌曲清單
    let currentSongIndex = 0; // 目前播放的歌曲索引

    // 1. 向 Flask API 獲取歌曲清單
    fetch('/api/songs')
        .then(response => response.json())
        .then(data => {
            songs = data; // 將獲取的歌曲儲存到 songs 陣列
            // 載入第一首歌並更新播放清單
            if (songs.length > 0) {
                loadSong(currentSongIndex);
                createPlaylist();
            }
        })
        .catch(error => {
            console.error('獲取歌曲清單失敗:', error);
        });

    // 2. 載入歌曲的函式
    function loadSong(index) {
        if (index >= 0 && index < songs.length) {
            const song = songs[index];
            audioPlayer.src = song.url; // 設定 <audio> 標籤的來源
            songTitleElement.textContent = song.title;
            songArtistElement.textContent = song.artist;
            currentSongIndex = index; // 更新目前的索引
            updatePlaylistUI(); // 更新播放清單的 UI (高亮顯示)
        }
    }

    // 3. 建立播放清單的 UI
    function createPlaylist() {
        playlistElement.innerHTML = ''; // 清空現有清單
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.textContent = `${song.title} - ${song.artist}`;
            li.dataset.index = index; // 儲存索引，方便點擊時知道是哪一首

            // 幫清單項目加上點擊事件
            li.addEventListener('click', () => {
                loadSong(index);
                playSong(); // 點擊清單後直接播放
            });
            playlistElement.appendChild(li);
        });
        updatePlaylistUI();
    }
    
    // 4. 更新播放清單 UI (高亮顯示目前歌曲)
    function updatePlaylistUI() {
        const items = playlistElement.getElementsByTagName('li');
        for (let i = 0; i < items.length; i++) {
            if (i === currentSongIndex) {
                items[i].classList.add('active');
            } else {
                items[i].classList.remove('active');
            }
        }
    }

    // 5. 定義控制函式
    function playSong() {
        audioPlayer.play();
    }

    function pauseSong() {
        audioPlayer.pause();
    }

    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            // 如果是第一首，就跳到最後一首
            currentSongIndex = songs.length - 1;
        }
        loadSong(currentSongIndex);
        playSong(); // 換歌後自動播放
    }

    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            // 如果是最後一首，就回到第一首 (循環播放)
            currentSongIndex = 0; 
        }
        loadSong(currentSongIndex);
        playSong(); // 換歌後自動播放
    }

    // 6. 綁定按鈕事件
    playBtn.addEventListener('click', playSong);
    pauseBtn.addEventListener('click', pauseSong);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    
    // 7. (額外功能) 當歌曲播放完畢時，自動播放下一首
    audioPlayer.addEventListener('ended', nextSong);

});