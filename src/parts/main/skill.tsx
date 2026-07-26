import { useEffect, useState } from 'react'
import {} from 'react-bootstrap';

type SkillItem = {
	name: string;
	exp_year: number;
	exp_rank: number;
	rewarks?: string | null;
};

function Skill() {
	const [skillsByType, setSkillsByType] = useState<Record<string, SkillItem[]>>({});

	useEffect(() => {
		const skillFiles: Record<string, string> = {
			'0': '/json/skill/language.json',
			'1': '/json/skill/framework.json',
			'2': '/json/skill/db.json',
			'3': '/json/skill/infra.json',
			'4': '/json/skill/qualificationIT.json',
			'5': '/json/skill/qualificationOther.json',
			'9': '/json/skill/other.json',
		};

		Promise.all(
			Object.entries(skillFiles).map(([type, filePath]) =>
				fetch(filePath)
					.then((res) => res.json())
					.then((data) => [type, data as SkillItem[]] as const)
			)
		)
			.then((results) => {
				const nextSkillsByType = Object.fromEntries(results) as Record<string, SkillItem[]>;
				setSkillsByType(nextSkillsByType);
			})
			.catch(console.error);
	}, []);

	const getListByType = (type: string) => skillsByType[type] ?? [];

	const languageList = getListByType('0'); // 言語
	const frameworkList = getListByType('1'); // フレームワーク
	const dbList = getListByType('2'); // DB
	const infraList = getListByType('3'); // インフラ 
	const qualificationITList = getListByType('4'); //資格（IT系）
	const qualificationOtherList = getListByType('5'); // 資格（その他）
	const otherList = getListByType('9'); // その他


	const makeExpRankValue = (expRank: number): string => {
		const rank = Math.max(0, Math.min(5, Math.floor(expRank)));
		return '★'.repeat(rank) + '☆'.repeat(5 - rank);
	}

  return (
	<>
		<section className="container-fluid js-fadein" id="skill">
			<h1 className="heading">スキル</h1>
			<div className="row">
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>言語</h2>
					</div>
					<div className="skill-detail">
						<table>
							<thead>
								<tr className="text-center">
									<th>種類</th>
									<th>経験年数</th>
									<th>得意度</th>
								</tr>
							</thead>
							<tbody>
								{languageList.map((item) => (
								<tr key={item.name} className="text-center">
								<td className="width-30">{item.name}</td>
								<td>{item.exp_year}年</td>
								<td>{makeExpRankValue(item.exp_rank)}</td>
							</tr>
							))}
							</tbody>
						</table>
					</div>
				</div>
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>フレームワーク</h2>
					</div>
					<div className="skill-detail">
						<table>
							<thead>
								<tr className="text-center">
									<th>種類</th>
									<th>経験年数</th>
									<th>得意度</th>
								</tr>
							</thead>
							<tbody>
								{frameworkList.map((item) => (
								<tr key={item.name} className="text-center">
								<td className="width-30">{item.name}</td>
								<td>{item.exp_year}年</td>
								<td>{makeExpRankValue(item.exp_rank)}</td>
							</tr>
							))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>DB</h2>
					</div>
					<div className="skill-detail">
						<table>
							<thead>
								<tr className="text-center">
									<th>種類</th>
									<th>経験年数</th>
									<th>得意度</th>
								</tr>
							</thead>
							<tbody>
								{dbList.map((item) => (
								<tr key={item.name} className="text-center">
								<td className="width-30">{item.name}</td>
								<td>{item.exp_year}年</td>
								<td>{makeExpRankValue(item.exp_rank)}</td>
							</tr>
							))}
							</tbody>
						</table>
					</div>
				</div>
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>インフラ</h2>
					</div>
					<div className="skill-detail">
						<table>
							<thead>
								<tr className="text-center">
									<th>種類</th>
									<th>経験年数</th>
									<th>得意度</th>
								</tr>
							</thead>
							<tbody>
								{infraList.map((item) => (
								<tr key={item.name} className="text-center">
								<td className="width-30">{item.name}</td>
								<td>{item.exp_year}年</td>
								<td>{makeExpRankValue(item.exp_rank)}</td>
							</tr>
							))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>その他</h2>
					</div>
					<div className="skill-detail">
						<table>
							<thead>
								<tr className="text-center">
									<th>種類</th>
									<th>経験年数</th>
								</tr>
							</thead>
							<tbody>
								{otherList.map((item) => (
									<tr key={item.name} className="text-center">
										<td className="width-30">{item.name}</td>
										<td>{item.exp_year}年</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
			<div className="accordion" id="acc-expRank">
				<div className="accordion-header">
					<button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
						得意度について
					</button>
				</div>
				<div className="accordion-collapse collapse" id="collapseOne" data-bs-parent="#acc-expRank">
				<div className="accordion-body">
					<table>
						<tbody>
							<tr>
								<td>★★★★★</td>
								<td>過去の成果物なしで作成可能、他メンバーに教示、成果物レビュー可能</td>
							</tr>
							<tr>
								<td>★★★★☆</td>
								<td>不具合調査、影響調査可能</td>
							</tr>
							<tr>
								<td>★★★☆☆</td>
								<td>通常業務（コーディング、テスト等）に問題なし</td>
							</tr>
							<tr>
								<td>★★☆☆☆</td>
								<td>調べながらであれば作業可能</td>
							</tr>
							<tr>
								<td>★☆☆☆☆</td>
								<td>現在勉強中</td>
							</tr>
						</tbody>
					</table>
					</div>
				</div>
			</div>
		</section>
			<section className="container-fluid" id="skill-Qual">
			<h1 className="heading">資格</h1>
			<div className="row">
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>IT系</h2>
					</div>
					<div className="skill-detail">
						<table>
							<tbody>
								{qualificationITList.map((item) => (
									<tr key={item.name}>
										<td>{item.name}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
				<div className="col-12 col-md-6 mb-3 min-h-200 ">
					<div className="skill-title">
						<h2>IT系以外</h2>
					</div>
					<div className="skill-detail">
						<table>
							<tbody>
								{qualificationOtherList.map((item) => (
									<tr key={item.name}>
										<td>{item.name}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</section>
	
	</>
  );
}

export default Skill
