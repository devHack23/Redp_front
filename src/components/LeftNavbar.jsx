
import './style.css';

export default function LeftNavbar() {
    return (
    <div className='leftNavbar'>   
        <div className='logo'>
            <h1>RED PRODUCT</h1>
        </div>
        <div className='menu'>
            <div className='menu-item'>
                <h3>Principal</h3>
             <ul>
                  <li>Dashboard</li>
                 <li>Hotels</li>
                </ul>
            </div>

            <div className='user'>
                <div className='user-img'>
                    <img className='img' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                </div>
                <div className='user-info'>
                    <h2>user</h2>
                    <p>en ligne</p>
                </div>
            </div>
        </div>
    </div>
    );
}