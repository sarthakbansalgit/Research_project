let isListening = false; // Flag to track whether Nexus is active
let isSpeaking = false; // Flag to track whether Nexus is speaking

function sendCommand() {
    const userInput = document.getElementById('user-input').value;
    fetch('/run_nexus', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: userInput }),
    })
    .then(response => response.json())
    .then(data => {
        // Display Nexus's response in the page
        document.getElementById('nexus-response').innerText = data.response;
        speak(data.response); // Read the response aloud
        console.log(data.response)
    })
    .catch(error => {
        console.error('Error:', error);
    });
}


function startVoiceRecognition() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.interimResults = false; // Show final results only
    recognition.continuous = true; // Keep listening continuously

    // Function to handle the result
    recognition.onresult = function(event) {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase(); // Get spoken input

        // Check if the user says 'Nexus' to activate the assistant
        if (!isListening && transcript.includes('nexus')) {
            isListening = true;
        } 
        
        // If Nexus is active, process commands
        if (isListening) {
            // Check if the user says 'terminate' to stop listening
            if (transcript.includes('terminate')) {
                isListening = false;
                console.log('Nexus deactivated.');
                speak('Nexus is now deactivated.');
                recognition.stop(); // Stop recognition
            } 
            else if (transcript == "nexus"){
                console.log('Nexus activated. Listening for commands...');
                speak('Nexus is now active. How can I assist you?');
            }
            else {
                // If any other command is spoken, process it
                document.getElementById('user-input').value = transcript; // Update input field
                console.log(transcript);
                sendCommand(); // Send command to Nexus       
            }
        }
    };

    recognition.onerror = function(event) {
        console.error('Recognition error:', event.error);
    };

   

    // Start recognition
    recognition.start(); 
    console.log('Nexus is listening for the wake word...');
    speak('Listening for Nexus to activate.');
}



function speak(text) {
    const synth = window.speechSynthesis;

    // Check if speech synthesis is currently speaking
    if (synth.speaking) {
        console.log('Speech synthesis is already speaking. Waiting to finish.');
        return; // Don't start a new speech until the current one finishes
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice to a female voice if available
    const voices = synth.getVoices();
    const femaleVoice = voices.find(voice => voice.name.toLowerCase().includes('female')) || voices[0];
    utterance.voice = femaleVoice;

    utterance.pitch = 1; // Adjust pitch (0 to 2)
    utterance.rate = 1; // Adjust speaking rate (0.1 to 10)

    // Event listener for when the speech ends
    utterance.onend = function() {
        console.log('Speech has finished.');
    };

    // Speak the text
    synth.speak(utterance);
}

