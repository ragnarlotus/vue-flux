import type { Component } from 'vue';
import type PlayerResource from '../../controllers/Player/Resource';
import type PlayerTransition from '../../controllers/Player/Transition';
import type { Direction } from '../../controllers/Player/types';
import type Resource from '../../resources/Resource';
import type { ResourceWithOptions } from '../../resources/types';
import type { TransitionWithOptions } from '../../transitions/types';

export interface VueFluxOptions {
	allowFullscreen?: boolean;
	allowToSkipTransition?: boolean;
	aspectRatio?: string;
	autohideTime?: number;
	autoplay?: boolean;
	bindKeys?: boolean;
	delay?: number;
	enableGestures?: boolean;
	infinite?: boolean;
	lazyLoad?: boolean;
	lazyLoadAfter?: number;
}

export interface VueFluxProps {
	options?: VueFluxOptions;
	rscs: (Resource | ResourceWithOptions)[];
	transitions: (Component | TransitionWithOptions)[];
}

export interface VueFluxEmits {
	(e: 'created'): void;
	(e: 'mounted'): void;
	(e: 'unmounted'): void;
	(e: 'play', resourceIndex: number | Direction, delay?: number): void;
	(e: 'stop'): void;
	(e: 'show', resource: PlayerResource, transition: PlayerTransition): void;
	(e: 'optionsUpdated'): void;
	(e: 'transitionsUpdated'): void;
	(e: 'resourcesPreloadStart'): void;
	(e: 'resourcesPreloadEnd'): void;
	(e: 'resourcesLazyloadStart'): void;
	(e: 'resourcesLazyloadEnd'): void;
	(e: 'fullscreenEnter'): void;
	(e: 'fullscreenExit'): void;
	(e: 'transitionStart', resource: PlayerResource, transition: PlayerTransition): void;
	(e: 'transitionCancel', resource: PlayerResource, transition: PlayerTransition): void;
	(e: 'transitionEnd', resource: PlayerResource, transition: PlayerTransition): void;
}

export interface VueFluxConfig {
	allowFullscreen: boolean;
	allowToSkipTransition: boolean;
	aspectRatio: string;
	autohideTime: number;
	autoplay: boolean;
	bindKeys: boolean;
	delay: number;
	enableGestures: boolean;
	infinite: boolean;
	lazyLoad: boolean;
	lazyLoadAfter: number;
}
