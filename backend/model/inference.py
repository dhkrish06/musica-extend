from pydub import AudioSegment

def extend_mp3_add_silence(input_path, output_path, extra_ms=5000):
    audio = AudioSegment.from_file(input_path, format="mp3")
    silence = AudioSegment.silent(duration=extra_ms)
    out = audio + silence
    out.export(output_path, format="mp3")
    return output_path
