import os
from dotenv import load_dotenv
from openai import OpenAI
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import json

load_dotenv(override=True)
api_key = os.getenv('OPENAI_API_KEY')

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)



# Check the key

if not api_key:
    print("No API key was found")
elif not api_key.startswith("sk-proj-"):
    print("An API key was found, but it doesn't start sk-proj-; please check you're using the right key")
elif api_key.strip() != api_key:
    print("An API key was found, but it looks like it might have space or tab characters at the start or end - please remove them")
else:
    print("API key found and looks good so far!")


openai = OpenAI()


@app.post("/analyze")
async def compare_outputs(
    pre_file: UploadFile = File(...),
    post_file: UploadFile = File(...)    
    ):

    try:
        # Open the file in read mode
        with open("output.json", 'r') as file:
            # Load the JSON data from the file
            example_output_text = json.load(file)
            
    except FileNotFoundError:
        print("Error: The file was not found.")
        return None
    except json.JSONDecodeError:
        print("Error: Failed to decode JSON from the file. Check file formatting.")
        return None 

    def messages(system_prompt, user_prompt):
        return [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]

    pre_text = (await pre_file.read()).decode("utf-8")
    post_text = (await post_file.read()).decode("utf-8")
    

    system_prompt = f"""
    you are a software to compare the two text files which are out puts of show commands before and after an upgrade.
    """
    user_prompt = f"""
    the pre-upgrade file contents are {pre_text} the post upgrade filecontents are {post_text}
    you are only to send structured JSON data from the command outputs in the pre and post files.
    here is the example JSON data - {example_output_text}    
    Please follow the fields in the above example JSON strictly without any changes in fields.
    Return a single array of 2 dictionairies - the first one containing the comparison and the second on containing the summaries.
    """
    messages = messages(system_prompt, user_prompt)

    response = openai.chat.completions.create(model="gpt-4.1", messages=messages)

    print(response.choices[0].message.content)
    return {"summary": response.choices[0].message.content}

