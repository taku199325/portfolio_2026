import {  } from 'react'
import {} from 'react-bootstrap';
const headerSrc = '/img/header.svg';

function Header() {
  return (
	<header id="header">
		<div className="header">
			<p>t.matsunaga portfolio</p>
			<img src={headerSrc} alt="ヘッダー" />
		</div>
	</header>

  );
}

export default Header;
