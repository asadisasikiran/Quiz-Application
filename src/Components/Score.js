import React, { Component } from 'react';
import '../App.css';

class Score extends Component {
  render() {
    const { score, onRestartQuiz, userName } = this.props;

    return (
      <div>
        <h2>Results</h2>
        <h4>Your score: {score} / 10</h4>
        <h5>Great job, {userName}..!!!</h5>
        <button onClick={onRestartQuiz} className="btn btn-primary mt-3">
          Let's Start Again
        </button>
      </div>
    );
  }
}

export default Score;
