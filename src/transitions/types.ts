import type { CSSProperties, Component } from 'vue';
import type { FluxComponent } from '../components/types';
import type { Direction } from '../controllers/Player/types';
import type Resource from '../resources/Resource';
import type Size from '../shared/Size/Size';

export interface TransitionProps {
	size: Size;
	from: Resource;
	to?: Resource;
	options?: object;
	maskStyle: CSSProperties;
	displayComponent: FluxComponent;
}

export interface TransitionOptions {
	direction?: Direction;
	easing?: CSSProperties['animation-timing-function'];
}

export interface TransitionConf {
	totalDuration?: number;
	direction?: Direction;
	easing: CSSProperties['animation-timing-function'];
}

export type TransitionComponent = Component & {
	totalDuration: number;
	onPlay: () => void;
};

export interface TransitionWithOptions {
	component: Component;
	options: object;
}
