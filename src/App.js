function App() {
  return (
    <div className="wrapper clear">
      <header>
        <div className="headerLeft">
          <img width={40} height={40} src="/img/logo.png" alt="Logo" />
          <div>
            <h3>React sneakers</h3>
            <p>Магазин лучших кросовок</p>
          </div>
        </div>
        <ul className="headerRight">
          <li className="cart">
            <img width={18} height={18} src="/img/cart.svg" alt="Cart" />
            <span>1205 руб.</span>
          </li>
          <li>
            <img width={18} height={18} src="/img/User.svg" alt="User" />
          </li>
        </ul>
      </header>
      <div className="content">
        <h1>Все кросовки</h1>
        <div className="sneakers">
                  <div className="card">
          <img width={133} height={112} src="/img/sneakers/1.jpg" alt="Sneakers" />
          <h5>Мужские Кроссовки Nike Blazer Mid Suede</h5>
          <div className="cardBottom">
            <div className="price">
              <span>ЦЕНА:</span>
              <b>12 999 руб.</b>
            </div>
            <button className="plusBtn">
              <img width={11} height={11} src="/img/Plus_cart.svg" alt="Plus" />
            </button>
          </div>
        </div>
                <div className="card">
          <img width={133} height={112} src="/img/sneakers/2.jpg" alt="Sneakers" />
          <h5>Мужские Кроссовки Nike Air Max 270</h5>
          <div className="cardBottom">
            <div className="price">
              <span>ЦЕНА:</span>
              <b>12 999 руб.</b>
            </div>
            <button className="plusBtn">
              <img width={11} height={11} src="/img/Plus_cart.svg" alt="Plus" />
            </button>
          </div>
        </div>
                <div className="card">
          <img width={133} height={112} src="/img/sneakers/3.jpg" alt="Sneakers" />
          <h5>Мужские Кроссовки Nike Air Max 270</h5>
          <div className="cardBottom">
            <div className="price">
              <span>ЦЕНА:</span>
              <b>8 499 руб.</b>
            </div>
            <button className="plusBtn">
              <img width={11} height={11} src="/img/Plus_cart.svg" alt="Plus" />
            </button>
          </div>
        </div>
                <div className="card">
          <img width={133} height={112} src="/img/sneakers/4.jpg" alt="Sneakers" />
          <h5>Кроссовки Puma X Aka Boku Future Rider</h5>
          <div className="cardBottom">
            <div className="price">
              <span>ЦЕНА:</span>
              <b>8 999 руб.</b>
            </div>
            <button className="plusBtn">
              <img width={11} height={11} src="/img/Plus_cart.svg" alt="Plus" />
            </button>
          </div>
        </div>
        </div>

        
      </div>
    </div>
  );
}

export default App;