import {  } from 'react'
import {} from 'react-bootstrap';

function Nav() {
  return (
	<nav id="top-nav">
		<h1 className="heading for-sp">目次</h1>
		<ul className="row container-fluid">
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#profile"><span>profile</span>プロフィール</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#skill"><span>skill</span>スキル</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#skill-Qual"><span>qualification</span>資格</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#career"><span>career</span>経歴</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#myapp"><span>myapp</span>自作アプリ</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#question"><span>Q＆A</span>よくある質問</a>
			</li>
			<li className="col-12 col-sm-2 mb-4">
				<a className="d-flex flex-column" href="#contact"><span>contact</span>お問い合わせ</a>
			</li>
		</ul>
  </nav>
  );
}

export default Nav
