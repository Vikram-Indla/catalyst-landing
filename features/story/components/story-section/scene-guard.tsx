import { Component, type ReactNode } from "react";

interface SceneGuardProps {
  readonly onFail: () => void;
  readonly children: ReactNode;
}

interface SceneGuardState {
  readonly hasFailed: boolean;
}

/** Keeps a scene that breaks from taking the page with it: the scene goes, and the drawing comes back. */
export class SceneGuard extends Component<SceneGuardProps, SceneGuardState> {
  override state: SceneGuardState = { hasFailed: false };

  static getDerivedStateFromError(): SceneGuardState {
    return { hasFailed: true };
  }

  override componentDidCatch(): void {
    this.props.onFail();
  }

  override render(): ReactNode {
    return this.state.hasFailed ? null : this.props.children;
  }
}
