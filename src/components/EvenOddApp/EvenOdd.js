import { Component } from "react";

import ".//EvenOdd.css";

class EvenOdd extends Component {
  state = {
    count: 0,
  };

  onIncrement = () => {
    const randomNumber = Math.round(Math.floor(Math.random()) * 100);

    this.setState((prevState) => ({
      count: prevState.count + randomNumber,
    }));
  };
  onClear = () => {
    // console.log("clear");
    this.setState((prevState) => ({
      clear: prevState.clear + 0,
      count: 0,
    }));
  };

  render() {
    const { count } = this.state;
    const isEven = count % 2 === 0;

    return (
      <div className="CountContainer">
        <div className="countCard">
          <h1 className="count">Count {count}</h1>

          <p className="text">Count is {isEven ? "Even" : "Odd"}</p>

          <button type="button" className="button" onClick={this.onIncrement}>
            Increment
          </button>
          <button type="button" className="button" onClick={this.onClear}>
            Clear
          </button>
          <p className="note">*Increase by random number between 0 to 100</p>
        </div>
      </div>
    );
  }
}

export default EvenOdd;
