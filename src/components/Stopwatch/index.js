import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    time: 0,
  }

  componentWillUnmount() {
    this.stopTimer()
  }

  runTimer = () => {
    if (this.timerId) return
    this.timerId = setInterval(() => {
      this.setState(prevState => ({
        time: prevState.time + 1,
      }))
    }, 1000)
  }

  stopTimer = () => {
    clearInterval(this.timerId)
    this.timerId = null
  }

  reset = () => {
    this.stopTimer()
    this.setState({time: 0})
  }

  render() {
    const {time} = this.state
    const minutes = String(Math.floor(time / 60)).padStart(2, '0')
    const seconds = String(time % 60).padStart(2, '0')

    return (
      <div className="main-div">
        <div className="stopwatch-card">
          <h1 className="heading">Stopwatch</h1>
          <div className="timer-container">
            <div className="timer-card">
              <div className="icon-title">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                  alt="stopwatch"
                  className="stopwatch-icon"
                />
                <p className="timer-title">Timer</p>
              </div>
              <h1 className="timer-display">
                {minutes}:{seconds}
              </h1>
              <div className="buttons-container">
                <button
                  className="btn start-btn"
                  type="button"
                  onClick={this.runTimer}
                >
                  Start
                </button>
                <button
                  className="btn stop-btn"
                  type="button"
                  onClick={this.stopTimer}
                >
                  Stop
                </button>
                <button
                  className="btn reset-btn"
                  type="button"
                  onClick={this.reset}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
