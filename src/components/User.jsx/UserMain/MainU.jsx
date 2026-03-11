import './MainU.css'

export default function MainU () {
    return (
    <div className='MainU-container'>
      <div className="top-bar"></div>
      
        <label htmlFor="password">Полис</label>
        <input
            type="password"
            id="password"
            name="password"              
        />

        <button type="submit">Записаться</button>
      
      <div className="bottom-bar"></div>
    </div>
    );
};