// fuente local (Fontsource): no depende de internet al renderizar
import '@fontsource/inter/latin-800.css';
import React from 'react';
import {
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
	type InteractiveTransformProps,
} from 'remotion';


type NumberCounterProps = InteractiveTransformProps & {readonly valor?: number; readonly sufijo?: string; readonly color?: string};

const NumberCounterInner: React.FC<NumberCounterProps> = ({style, valor = 24813, sufijo = '', color = '#171717'}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	const progress = interpolate(frame, [0, durationInFrames * 0.75], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.exp),
	});

	const current = Math.round(progress * valor);

	return (
		<Interactive.Div
			name="Container"
			showInTimeline={false}
			style={{
				display: 'flex',
				width: '100%',
				height: '100%',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'Inter',
				fontSize: 150,
				fontWeight: 800,
				color,
				fontVariantNumeric: 'tabular-nums',
				letterSpacing: '-0.03em',
				lineHeight: 1,
				...style,
			}}
		>
			{current.toLocaleString('es-ES')}{sufijo}
		</Interactive.Div>
	);
};

export const NumberCounter = Interactive.create({
	Component: NumberCounterInner,
	componentName: '<NumberCounter>',
});