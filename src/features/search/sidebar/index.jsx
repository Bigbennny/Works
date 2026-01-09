import { useState } from 'react'
import React from 'react';

export const SideBar = ({ setData }) => {
    const [bodyValue, setBodyValue] = useState();
    const [text, setText] = useState([]);

    const handleClick = async () => {
        // Make the API call depending on the search parameters provided..
        try {
            if (!bodyValue) {
                alert('Invalid value for Role Type');
                return;
            }
            // Else proceed...
            const fetchAPI = await fetch('https://search.torre.co/opportunities/_search?currency=USD&size=10', {
                method: 'POST', headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'and': [
                        {
                            'keywords': {
                                'term': bodyValue,
                                'locale': 'en'
                            }
                        }
                    ]
                })
            });

            const response = await fetchAPI.json();

            console.log(response.results);

            setData(response.results);
            setText(response.results);

        } catch (error) {
            alert('Error occured: ' + error.message)
        }
    }

    return (
        <div>
            <div>
                <label htmlFor='input'>Role Type</label>
                <input
                    value={bodyValue}
                    onChange={e => setBodyValue(e.target.value)}
                    type='text'
                />
            </div>
            <button onClick={handleClick}>Search</button>

            <div>
                {text.length > 0 ? text?.map((data) => {
                    return <div key={data.id}>
                        <h2>{data.objective}</h2>
                        <span>Remote? {data.remote}</span>
                        <span>Open? {data.status}</span>
                    </div>
                }) : <span>No results.</span>}
            </div>
        </div>
    )
}
