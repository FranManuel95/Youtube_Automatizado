// fuente local (Fontsource): no depende de internet al renderizar
import '@fontsource/cormorant-garamond/latin-700.css';
import {Circle} from '@remotion/rough-notation';
import React from 'react';
import {
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
	type InteractiveTransformProps,
} from 'remotion';

const fontFamily = 'Cormorant Garamond';

type CircleMarkerProps = InteractiveTransformProps & {readonly antes?: string; readonly marcado?: string; readonly despues?: string; readonly color?: string};

const CircleMarkerInner: React.FC<CircleMarkerProps> = ({style, antes = 'How much ', marcado = 'circular', despues = 'financing is in AI?', color = '#2563eb'}) => {
	const frame = useCurrentFrame();

	return (
		<Interactive.Div
			name="Container"
			showInTimeline={false}
			style={{
				fontSize: 80,
				fontWeight: 700,
				lineHeight: 1.1,
				color: '#171717',
				fontFamily,
				width: 800,
				...style,
			}}
		>
			<Interactive.Span>{antes}</Interactive.Span>
			<Circle
				name="Circle annotation"
				progress={interpolate(frame, [0, 43], [0, 1], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
					easing: [Easing.bezier(0.42, 0, 0.58, 1)],
					posterize: 4,
				})}
				seed={interpolate(frame, [0, 89], [1, 90], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
					posterize: 4,
				})}
				roughness={1.8}
				strokeWidth={12}
				color={color}
				padding={{
					left: 10,
					right: 10,
					top: 10,
					bottom: 10,
				}}
				box="inside"
			>
				{marcado}
			</Circle>{' '}
			<Interactive.Span>{despues}</Interactive.Span>
		</Interactive.Div>
	);
};

export const CircleMarker = Interactive.create({
	Component: CircleMarkerInner,
	componentName: '<CircleMarker>',
});