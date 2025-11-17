import { Component } from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console for debugging
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    
    // You can also log to an error reporting service here
    this.setState({
      error,
      errorInfo
    });
  }

  handleReset = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null 
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorMessage
          title="Ứng dụng gặp lỗi"
          message="Đã có lỗi không mong muốn xảy ra. Vui lòng thử tải lại trang hoặc quay về trang chủ."
          onRetry={() => {
            this.handleReset();
            window.location.reload();
          }}
          showBackHome={true}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
