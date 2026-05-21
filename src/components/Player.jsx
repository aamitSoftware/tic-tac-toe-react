import {useState} from 'react';


export default function Player({initialName , symbol,isActive, onNameChange}) {
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        setIsEditing((editing) => !editing); // best practice to use the callback form of state update when the new state depends on the previous state.
        if(isEditing){
            onNameChange(symbol, playerName);      
        }
    }

    function handleChange(event){
        setPlayerName(event.target.value);
    }

    let editablePlayerName=<span  className="player-name">{playerName}</span>;

    if(isEditing) {
        editablePlayerName = <input type="text" required value={playerName} onChange={handleChange}/>;
    }

    return(
        <li className={isActive? 'active':undefined}>  
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
        </li> 
    )
}