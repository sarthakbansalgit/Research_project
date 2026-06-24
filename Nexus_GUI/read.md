
        <div class="main-container">
                <div class="chat-header">
                        <h2>Nexus</h2>
                    </div>
                </div>

                <div class="container">
                    <div class="user-msg">                        
                            <h4>you</h4>
                            <div id="user"></div>
                    </div> 
                    <div class="user-msg">                        
                        <h4>nexus</h4>
                        <div id="nexus-response"></div>
                </div> 
                 
                        

                <div class="input-area">
                        <input type="text" name="text" id="user-input" placeholder="Say Something...">
                        <button onclick="sendCommand()">Send</button>
                        <button onclick="startVoiceRecognition()">🎤 Speak</button>

                </div>

            </div>

        </div>


    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
