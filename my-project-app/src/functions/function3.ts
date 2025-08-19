export const countCharacterFrequency = (inputString: string, character: string): number => {
    if (character.length !== 1) {
        throw new Error("The character parameter must be a single character.");
    }
    
    let frequency = 0;
    for (const char of inputString) {
        if (char === character) {
            frequency++;
        }
    }
    return frequency;
};