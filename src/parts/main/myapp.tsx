import { useEffect, useState } from 'react'

type MyAppItem = {
  id: number;
  name: string;
  app_url: string;
  image_url?: string | null;
  detail?: string | null;
  making_flg: number;
};

function Myapp() {
  const [apps, setApps] = useState<MyAppItem[]>([]);

  useEffect(() => {
    fetch('/json/ｍyapp.json')
      .then((res) => res.json())
      .then((data) => setApps(data as MyAppItem[]))
      .catch(console.error);
  }, []);

  const resolvePublicImage = (path?: string | null) => {
    if (!path) return undefined;
    // convert relative src paths like ../../img/index.svg -> /img/index.svg
    return path.replace(/^(\.\.\/)+/, '/');
  };

  return (
    <>
      <section id="myapp" className="js-fadein container-fluid">
        <h1 className="heading">自作ツール・アプリ</h1>
        <div className="row">
          {apps.map((app) => {
            const imgSrc = resolvePublicImage(app.image_url);
            return (
              <div className="col-12 col-md-4 mb-3" key={app.id}>
                <div className="app-list">
                  {imgSrc && app.making_flg === 1 ? (
                    <div className="app-thumb">
                      <a href={app.app_url}>
                        <img src={imgSrc} alt={app.name} />
                      </a>
                    </div>
                  ) : imgSrc ? (
                    <div className="app-thumb">
                      <img src={imgSrc} alt={app.name} />
                    </div>
                  ) : null}
                  <div className="app-detail">
                    <h3 dangerouslySetInnerHTML={{ __html: app.name }}></h3>
                    <p dangerouslySetInnerHTML={{ __html: app.detail ?? '' }}></p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Myapp;
