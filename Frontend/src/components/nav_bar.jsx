import {useEffect, useRef} from 'react';

function Navbar(){
  const profileTriggerRef = useRef(null);
  const profileMenuRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchIconRef = useRef(null);
  const userIdRef = useRef(null);

  useEffect(() => {
    const profileTrigger = profileTriggerRef.current;
    const profileMenu = profileMenuRef.current;
    const searchInput = searchInputRef.current;
    const searchIcon = searchIconRef.current;
    const userIdEl = userIdRef.current;

    function toggleProfile() {
      if (profileMenu) profileMenu.classList.toggle('open');
    }

    function onSearchClick() {
      if (searchInput) searchInput.focus();
    }

    if (profileTrigger) profileTrigger.addEventListener('click', toggleProfile);
    if (searchIcon) searchIcon.addEventListener('click', onSearchClick);
    if (userIdEl) userIdEl.textContent = localStorage.getItem('userId') || '';

    return function cleanup() {
      if (profileTrigger) profileTrigger.removeEventListener('click', toggleProfile);
      if (searchIcon) searchIcon.removeEventListener('click', onSearchClick);
    };
  }, []);

  return (
    <>
      <header className='navbox'>
        <div className='nav-left'>
          <div id='logo'>
            <a href=''>Logo</a>
          </div>
        </div>

        <nav className='nav-links' aria-label='Primary navigation'>
          <a href=''>Home</a>
          <a href=''>Products</a>
          <a href=''>About</a>
        </nav>

        <div className='nav-right'>
          <div className='searchbox'>
            <input type='text' id='search_id' ref={searchInputRef} placeholder='Search' />
            <button id='search_icon' ref={searchIconRef} className='icon-btn'>🔍</button>
          </div>
          <div className="card">
            <a href=''>🛒</a>
          </div>
          <div className="profile_tap" id='user_details'>
            <div className="profile_trigger" ref={profileTriggerRef}>
              <button className='icon-btn' id='profile_logo'>👤</button>
            </div>
            <div className="profile_menu" ref={profileMenuRef}>
              <div className="buttons" id="user">
                <p>Hello user</p>
                <p id='user_id' ref={userIdRef}></p>
              </div>
              <div className="buttons" id="my_order">
                <a href=''>My orders</a>
              </div>
              <div className="buttons" id="logout">
                <a href=''>Logout</a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar;
