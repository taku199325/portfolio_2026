import { useEffect, useState } from 'react'
import {} from 'react-bootstrap';
const questionerSrc = '/img/questioner.png';
const myiconSrc = '/img/myicon.jpg';

type QuestionItem = {
  id: number;
  q_no: number;
  question: string;
  answer: string;
};

function Question() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);

  useEffect(() => {
    fetch('/json/question.json')
      .then((res) => res.json())
      .then((data) => setQuestions(data as QuestionItem[]))
      .catch(console.error);
  }, []);


  return (
    <section id="question" className="js-fadein">
      <h1 className="heading">よくありそうな質問</h1>
      <p>ここには案件面談で質問されそうな内容、実際に質問された内容を記載していく</p>

      {questions.map((q) => (
        <div className="q-a-contents" key={q.id}>
          <div className="d-flex justify-content-start">
            <div className="width-20 d-flex align-items-center">
              <div className="icon">
                <img src={questionerSrc} alt="質問者" />
              </div>
            </div>
            <div className="q-detail">
              <span>Q{q.q_no}</span> <span dangerouslySetInnerHTML={{ __html: q.question }}></span>
            </div>
          </div>

          <div className="d-flex justify-content-end">
            <div className="answer">
              <span dangerouslySetInnerHTML={{ __html: q.answer }}></span>
            </div>
            <div className="width-20 d-flex align-items-center">
              <div className="icon">
                <img src={myiconSrc} alt="自分のアイコン" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Question;
