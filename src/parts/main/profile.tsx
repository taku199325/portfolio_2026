import {  } from 'react'
import {} from 'react-bootstrap';
const myiconSrc = '/img/myicon.jpg';

function Profile() {
  const getCurrentAge = () => {
	// 生年月日から現在の年齢を計算する関数
	const birthDate = new Date('1993-10-25');
	const today = new Date();
	let age = today.getFullYear() - birthDate.getFullYear();
	const monthDifference = today.getMonth() - birthDate.getMonth();
	if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
		age--;
	}
	return age;
  }
  return (
	<section id="profile">
		<h1 className="heading">プロフィール</h1>
		<div className="row">
			<div className="col-12 col-md-6 mb-3">
				<div className="my-icon">
					<img src={myiconSrc} alt="自分のアイコン" />
				</div>
				<div className="my-profile-detail">
					<p>松永 卓郎 ({getCurrentAge()})</p>
				</div>
			</div>
			<div className="col-12 col-md-6 mb-3">
				<p>2016年大阪の理系の大学の工学部卒業</p>
				<p>大学の研究でpythonを用いた機械学習のプログラムに携わり、<br/>
					プログラミングに興味を持つ</p>
				<p>新卒で約2年ほど電気電子関係の会社に勤めていたが、<br/>
					やはりプログラミングを仕事にしたかったのと、<br/>
					煩雑な繰り返し作業を自動化したいという考えでIT系に転職を決意</p>
				<p>そこで友人の紹介によりSIer会社に転職</p>
				<p>約4年ほど勤めていたが、３回目の現場異動で申請作業と<br/>
					Excelの書式チェックがメイン作業の現場に配属され、<br/>
					「これでは技術向上が望めないのでは？」と思いもう一度転職を決意</p>
				<p>次に現場を自由に選べるSESに転職し、<br/>
				そこでさまざまな言語、フレームワーク、インフラの経験を積んだ</p>
				<p>約4年間SESで実績を積み、現在はフリーランスとして活動中</p>
			</div>
		</div>
	</section>
  );
}

export default Profile
