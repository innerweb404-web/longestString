import React, { useState } from "react";
import '../styles/longest.css'; 

export default function LongestSubstring() {
    const [text, setText] = useState("");
    const [result, setResult] = useState("");

    // This function finds the longest substring without repeating characters
    const getLongest = (str) => {
        let start = 0; // starting index of current substring
        let longest = ""; // to store the longest substring found
        let lastSeen = {}; // to store the last seen index of each character

        // Iterating through each character of the string
        for (let i = 0; i < str.length; i++) {
        const char = str[i];

        // If the character was seen and is within the current substring
        if (lastSeen[char] >= start) {

            // Move the start to one position after the last seen index of the character
            start = lastSeen[char] + 1;
        }

        lastSeen[char] = i;

        // Update the longest substring if the current one is longer
        const current = str.slice(start, i + 1);

        // Check and update longest substring
        if (current.length > longest.length) {
            longest = current;
        }
        }

        // Return the length of the longest substring found
        return longest.length;
    };

    

    const handleCheck = () => {
        setResult(getLongest(text));
    };

    return (

        <div className="wrapper">
            <h2 className="title">
                Longest Substring Without Repeating Characters
            </h2>

            <input
                className="input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type any string here..."
            />

            <button className="btn" onClick={handleCheck}
            disabled={!text.trim()}>
                Check
            </button>

            <p className="output">
                <strong>Result:</strong> {result || "..."}
            </p>
        </div>
    );
}