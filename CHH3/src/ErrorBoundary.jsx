import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, info) {
    console.log("Error caught:", error);
    console.log("Info:", info);
  }

  // reset
  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, border: "1px solid red" }}>
          <h2>Something went wrong</h2>

          <p style={{ color: "red" }}>
            {this.state.error?.message}
          </p>

          <button onClick={this.resetError}>
            Retry / Reset
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}