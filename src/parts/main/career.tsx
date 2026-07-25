import { useEffect, useState } from 'react';

type CareerItem = {
  id: number;
  start_date: string;
  end_date: string | null;
  project: string;
  detail?: string;
  ph1: number;
  ph2: number;
  ph3: number;
  ph4: number;
  ph5: number;
  ph6: number;
  ph7: number;
  ph8: number;
};

function Career() {
  const [careers, setCareers] = useState<CareerItem[]>([]);
  const [showCareer, setShowCareer] = useState(1);

  useEffect(() => {
    fetch('/json/career.json')
      .then((res) => res.json())
      .then((data) => setCareers(data as CareerItem[]))
      .catch(console.error);
  }, []);

	const changeDisp = () => {
		setShowCareer((prev) => (prev === 1 ? 2 : 1));
	}

  return (
	<>
		<section id="career" className="js-fadein">
			<h1 className="heading">経歴</h1>
			<div className="row">
				<table className="table table-striped-columns">
					<thead className="thead-dark">
						<tr className="text-center">
							<th>期間</th>
							<th>案件名 / 実績
								<button id="js-switch-career-button" 
								className="btn btn-outline-secondary"
								onClick={changeDisp}>表示切り替え: {showCareer === 1 ? '実績' : '工程'}
								</button>
							</th>
						</tr>
					</thead>
					<tbody id="js-switch-career">
						{careers.map((item) => (
							<tr key={item.id}>
								<td className="text-center term">
									<div><span>{item.start_date}</span></div>
									<div className="rotate-90"><span> 〜 </span></div>
									<div><span>{item.end_date}</span></div>
								</td>
								<td>
									<div><p className="project-text" dangerouslySetInnerHTML={{ __html: item.project }} /></div>
									<div className={`indent-1 js-switch-1 fade-in-right ${showCareer !== 1 ? 'js-switch-hide' : ''}`}>
										<p dangerouslySetInnerHTML={{ __html: item.detail || '' }} />
									</div>
									<div className={`js-switch-2 ${showCareer !== 2 ? 'js-switch-hide' : ''}`}>
										<table className="ph-detail table table-bordered table-striped">
											<thead>
												<tr className="text-center">
													<td scope="col">要件定義</td>
													<td scope="col">基本設計</td>
													<td scope="col">詳細設計</td>
													<td scope="col">実装</td>
													<td scope="col">単体テスト</td>
													<td scope="col">結合テスト</td>
													<td scope="col">システムテスト</td>
													<td scope="col">運用保守</td>
												</tr>
											</thead>
											<tbody>
												<tr className="text-center">
													<td>{item.ph1 ? '○' : '×'}</td>
													<td>{item.ph2 ? '○' : '×'}</td>
													<td>{item.ph3 ? '○' : '×'}</td>
													<td>{item.ph4 ? '○' : '×'}</td>
													<td>{item.ph5 ? '○' : '×'}</td>
													<td>{item.ph6 ? '○' : '×'}</td>
													<td>{item.ph7 ? '○' : '×'}</td>
													<td>{item.ph8 ? '○' : '×'}</td>
												</tr>
											</tbody>
										</table>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	</>
  )
}

export default Career
