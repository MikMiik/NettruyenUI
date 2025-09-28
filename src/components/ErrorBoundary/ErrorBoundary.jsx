import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Log error
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Đã có lỗi xảy ra. Vui lòng tải lại trang.</h2>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
