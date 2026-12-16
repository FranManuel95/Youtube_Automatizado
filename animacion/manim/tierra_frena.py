"""Escena Manim (demo): la Tierra gira, se frena en seco y lo suelto sale disparado en tangente.
Render (fondo transparente, para superponer en Remotion):
  /home/user/.venv-manim/bin/manim -qh --fps 30 -r 1080,1080 --format webm -t manim/tierra_frena.py TierraFrena \
      --media_dir /tmp/manim && cp .../TierraFrena.webm public/manim/
Sin LaTeX instalado: usar Text, no MathTex."""
import numpy as np
from manim import (DOWN, ORIGIN, RIGHT, UP, Arc, Arrow, Circle, Dot, Line, Scene, Text, ValueTracker,
                   VGroup, always_redraw, linear, rate_functions)

TINTA, AZUL, VERDE, AMBAR = '#1d1a24', '#3B6EA8', '#5E8C4A', '#E0A030'


class TierraFrena(Scene):
    def construct(self):
        R = 2.1
        tierra = VGroup(Circle(R, color=TINTA, stroke_width=8, fill_color=AZUL, fill_opacity=1))
        # «continentes» como arcos gruesos que giran con la Tierra
        conts = VGroup(*[Arc(radius=R * 0.82, start_angle=a, angle=0.7, color=VERDE, stroke_width=46) for a in (0.3, 2.4, 4.2)])
        tierra.add(conts)
        eje = Line(ORIGIN + UP * (R + 0.5), ORIGIN - UP * (R + 0.5), color=TINTA, stroke_width=4).set_opacity(0.5)
        self.add(eje, tierra)
        giro = ValueTracker(1.0)  # 1 = velocidad normal, 0 = parada
        tierra.add_updater(lambda m, dt: m.rotate(giro.get_value() * dt * 1.4, about_point=ORIGIN))
        vel = always_redraw(lambda: Arrow(R * RIGHT + 0.1 * UP, R * RIGHT + (0.1 + 1.6 * giro.get_value()) * UP,
                                          color=AMBAR, stroke_width=10, buff=0, max_tip_length_to_length_ratio=0.3))
        txt = Text('1.670 km/h', font_size=56, color=TINTA, weight='BOLD').move_to([1.6, R + 1.2, 0])
        self.add(vel)
        self.play(txt.animate.set_opacity(1), run_time=0.6)
        self.wait(1.4)
        # frenazo
        self.play(giro.animate.set_value(0), txt.animate.set_opacity(0.3), run_time=0.5, rate_func=rate_functions.ease_out_expo)
        # objetos sueltos en la superficie salen en tangente
        puntos = [R * np.array([np.cos(a), np.sin(a), 0]) for a in np.linspace(0.2, 2 * np.pi, 9, endpoint=False)]
        dots = VGroup(*[Dot(p, radius=0.11, color=AMBAR) for p in puntos])
        self.add(dots)
        anims = []
        for d, p in zip(dots, puntos):
            tang = np.array([-p[1], p[0], 0]) / R
            anims.append(d.animate.shift(tang * 4.5))
        self.play(*anims, run_time=1.2, rate_func=linear)
        aviso = Text('¡Todo sale despedido!', font_size=60, color=TINTA, weight='BOLD').to_edge(DOWN, buff=0.3)
        self.play(aviso.animate.set_opacity(1), run_time=0.4)
        self.wait(0.8)
