import React from "react";
import Error from "../../pages/ErrorPage/Error.jsx";

export class ErrorBoundary extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = { hasError: props?.hasError ? props?.hasError : false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this?.state?.hasError) {
      return <Error />;
    }

    return this?.props?.children;
  }
}
