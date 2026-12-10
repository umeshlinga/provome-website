import { Component, type ReactNode } from 'react';

interface SceneBoundaryProps {
  /** Rendered in place of the scene if the scene throws. */
  fallback: ReactNode;
  children: ReactNode;
}

interface SceneBoundaryState {
  failed: boolean;
}

/**
 * SceneBoundary — a decorative 3D scene must never take the page down
 * with it. If the scene throws while mounting or rendering (for
 * example, because WebGL context creation failed), the fallback
 * artwork is shown instead and the rest of the page is untouched.
 */
export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state: SceneBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneBoundaryState {
    return { failed: true };
  }

  componentDidCatch(): void {
    // The scene is decorative; there is nothing to report. The
    // fallback already tells the visitor everything the scene would.
  }

  render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
