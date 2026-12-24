import { Component } from "react";
import ErrorMessage from "./ErrorMessage";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? <ErrorMessage /> : this.props.children;
  }
}
