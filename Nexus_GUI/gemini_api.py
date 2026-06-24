# main.py

import google.generativeai as genai

# Configure the API
api_key = "AIzaSyAbhe7wqDbnVV_brCg8nsmxzE74o4zaNFg"
genai.configure(api_key=api_key)


def get_gemini_response(message):
    generation_config = {
        "temperature": 0.5,
        "top_p": 0.85,
        "top_k": 20,
        "max_output_tokens": 100,  # Limit to about 5-6 lines
        "response_mime_type": "text/plain",
    }

    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        generation_config=generation_config
    )

    chat_session = model.start_chat(history=[])
    response = chat_session.send_message(message)
    return response.text.strip()

