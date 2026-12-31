## Dear Reader
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

First of all, happy almost New Year 🎉. We're entering a prime year, and a twin prime at that.

This year was a mess, but honestly I did learn a lot of physics. In January, I didn't even know what a Lagrangian was, and now, I can almost pretend to understand general relativity. Had a lot of experiences I'm glad I had, met some people I'm glad I met. To sort of "mark" current progress and how much I still have to learn, I wanted a post on black hole physics before the year was over. So this is the result. It seemed like a fitting way to wrap up this inferno of a year.

And there's the elephant in the room. I never expected in my wildest dreams that AI would solve the Riemann hypothesis, Birch & Swinnerton-Dyer, and (maybe) Navier-Stokes in one year. I am kind of relieved that so far, physics has proven more resistant to AI than mathematics. Nature doesn't give up her secrets that easily. Then again, I'm not sure what to expect for 2027. Personally, I'll keep doing physics even if AI solves quantum gravity, just because I can't not do physics, but the landscape might become drastically different.

Whatever happens with AI, physics is still beautiful, and this is a post (partially) brought on by a need to remind myself of that. If you've been tracking my projects and posts&mdash;which no one does, who am I kidding&mdash;you'll see a recent interest in black hole physics. I don't expect to make this a career, but it's satisfying to learn about and seems pretty relevant in modern physics. A cool topic I came across during my foray into black hole Love numbers (stay tuned for February...) was Chandrasekhar duality. It's actually not that complicated while being mathematically rich.

The post is an amalgamation of my months-long <a href="https://github.com/gyang0/love" target="_blank">Love number project writeup</a> on GitHub, several review articles on arXiv, and bits & pieces from what little I know. It's meant to be a simplified overview focused on one concept, lesser in scope than my GitHub notes. Enjoy.

<figure>
    <img style="width:200px" src="https://upload.wikimedia.org/wikipedia/commons/1/1f/Subrahmanyan_Chandrasekhar.jpg">
    <figcaption>The legendary S. Chandrasekhar himself</figcaption>
</figure>

## 1. A Taste of Black Hole Perturbation Theory
### 1.1 Background
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

Chandrasekhar called black holes "the most perfect macroscopic objects there are in the universe," for their construction required only "our concepts of space and time." Perfect as they are, black holes are notoriously difficult to work with. This isn't really their fault. It's just that finding solutions to the nonlinear Einstein Field Equations is difficult.
$$R_{\mu\nu}-\frac 1 2 Rg_{\mu\nu} = \frac{8\pi G}{c^4}T_{\mu\nu}$$

Known vacuum solutions to the Field Equations are the Schwarzschild and Kerr metrics. Given the difficulty of analytically solving the Field Equations, physicists can instead solve for small perturbations from known metrics.

### 1.2 The Einstein-Hilbert Action
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

Instead of the Field Equations, we can choose a Lagrangian formalism for general relativity. This uses the Einstein-Hilbert action:
$$S_\text{EH}=\frac{1}{16\pi G}\int d^4x \ \sqrt{-g}R$$

It can be seen that varying $S$ and enforcing the EoM condition $\delta S = 0$ reproduces the vacuum Field Equations. Specifically,
$$\begin{align*}
    \delta S_\text{EH} &= \frac{1}{16\pi G}\left[\int d^4 x (\delta\sqrt{-g})R + \int d^4x \sqrt{-g}\delta R\right] \\
    &= \frac{1}{16\pi G}\left[\int d^4 x (\delta\sqrt{-g})R + \int d^4x \sqrt{-g}(\delta g^{\mu\nu}R_{\mu\nu}) + \int d^4x\sqrt{-g}g^{\mu\nu}\delta R_{\mu\nu}\right] \\
    &= \frac{1}{16\pi G}\int d^4 x \ \delta g^{\mu\nu}\sqrt{-g}\left(R_{\mu\nu} - \frac 1 2 g_{\mu\nu}R\right)
\end{align*}$$

Slightly unrelated, but note how the form of the action makes it clear that the theory has diffeomorphism invariance! The metric transforms as $g_{\mu\nu}'(x')=\frac{\partial x^\rho}{\partial x^{\mu\prime}}\frac{\partial x^\sigma}{\partial x^{\nu\prime}}g_{\rho\sigma}(x)$. So the determinant transforms as $\det(g_{\mu\nu}')=\left|\frac{\partial x}{\partial x'}\right|^2 \det(g_{\mu\nu})$, and $\sqrt{-g}$ is a scalar density of weight $+1$. A standard change-of-basis with the Jacobian, $d^4x'=\left|\text{det}\frac{\partial x}{\partial x'}\right|^{-1}d^4x$, shows that $d^4x$ is a scalar density of weight $-1$. The weights cancel, while the Ricci scalar $R$ automatically has diffeomorphism invariance. Thus the combination of $d^4x$, $\sqrt{-g}$, and $R$ has diffeomorphism invariance, and so does the Einstein-Hilbert action. I.e. A relabeling of coordinates doesn't change the underlying theory.

### 1.3 The Fierz-Pauli Action
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

We expanding our metric $g_{\mu\nu}$ into a flat background metric $\eta_{\mu\nu}$ and a small perturbation $h_{\mu\nu}$.
$$g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}\quad,\quad h \ll 1$$

The Fierz-Pauli action can be "derived" by linearizing the Einstein-Hilbert action to order $O(h^2)$. The steps actually aren't bad; it's just really tedious to go from metric & inverse metric $\rightarrow$ Christoffels $\rightarrow$ Riemann tensor $\rightarrow$ Ricci tensor & Ricci scalar. But doing all that and plugging it into the Einstein-Hilbert action is a straightforward way to get the Fierz-Pauli action for a perturbing field $h_{\mu\nu}$. At the end, we promote partial derivatives to covariant ones&mdash;a slick way to keep expressions tensorial and consider more general background metrics than Minkowski space $\eta_{\mu\nu}$. 
$$S_\text{PF} = M_p^2\int d^4 x\ \sqrt{-g}\left[-\frac 1 2 (\nabla_\rho h_{\mu\nu})(\nabla^\rho h^{\mu\nu}) + (\nabla_\mu h_{\nu\rho})(\nabla^\nu h^{\mu\rho}) - \nabla_\mu h^{\mu\nu}\nabla_\nu h + \frac 1 2 (\nabla_\rho h)(\nabla^\rho h) - \frac 1 2 m^2\left(h_{\mu\nu}h^{\mu\nu} - h^2\right)\right]$$

<!-- Fierz-Pauli action -->
<!-- Solving, & be honest about what I couldn't do but will do in future -->

## 2. The Regge-Wheeler-Zerilli Master Equation
### 2.1 Even & Odd Sectors of the Perturbation
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

$h_{\mu\nu}$ is a symmetric rank-2 tensor, and thus has 10 independent components. Work in the Schwarzschild solution, whose metric in spherical coordinates is
$$ds^2 = -f(r)dt^2 + \frac{1}{f(r)}dr^2 + r^2 d\theta^2 + r^2\sin^2\theta \ d\varphi^2 \quad,\quad f(r) = 1-\frac{2GM}{r}$$

We can take advantage of Schwarzschild's spherical symmetry to split the perturbation in even and odd modes. Even modes get a factor of $(-1)^l$ under parity, while odd modes get a factor of $(-1)^{l+1}$. Parity transformation in a spherical harmonic means $Y_l^m(\pi-\theta, \phi + \theta) = (-1)^lY_l^m(\theta, \phi)$.
$$\begin{gather*}
    h_{\mu\nu} = \sum_{lm}(h_{\mu\nu}^\text{even} + h_{\mu\nu}^\text{odd})
\end{gather*}$$

Following the form of Rodríguez et al. (2026) or Pani (2013), the even-type perturbation is parametrized with 7 fields $\(H_0, H_1, H_2, \mathcal H_0, \mathcal H_1,\mathcal K,\mathcal G)$, while the odd-type perturbation is parametrized with 3 fields $(h_0, h_1, h_2)$.
$$\begin{gather*}
    h_{\mu\nu}^\text{even} = \begin{pmatrix}
        f(r)H_0(t, r) & H_1(t, r) & \mathcal H_0(t, )\partial_\theta & \mathcal H_0(t, r)\partial_\varphi \\
        & \frac{1}{f(r)}H_2(t, r) & \mathcal H_1(t, r)\partial_\theta & \mathcal H_1(t, r)\partial_\varphi \\
        & & r^2(\mathcal K(t, r) + \mathcal G(t, r)\partial_\theta^2) & r^2\mathcal G(t, r)\nabla_\theta\nabla_\varphi \\
        &&& r^2(\sin^2\theta\,\mathcal K(t, r) + \mathcal G(t, r)\nabla_\varphi^2)
    \end{pmatrix}Y_{lm} \\
    h_{\mu\nu}^\text{odd} = \begin{pmatrix}
        0 & 0 & -h_0(t, r)\csc\theta\,\partial_\varphi & h_0(t, r)\sin\theta\,\partial_\theta \\
        & 0 & -h_1(t, r)\csc\theta\,\partial_\varphi & h_1(t, r)\sin\theta\,\partial_\theta \\
        && -h_2(t, r)\csc\theta\,\nabla_\theta\nabla_\varphi & \frac 1 2 h_2(t, r)(\sin\theta\,\partial_\theta^2 - \csc\theta\,\nabla_\varphi^2) \\
        &&& h_2(t, r)\sin\theta\,\nabla_\theta\nabla_\varphi
    \end{pmatrix}Y_{lm} \\
    \nabla_\theta\nabla_\varphi = \partial_\theta\partial_\varphi - \cot\theta\,\partial_\varphi \\
    \nabla_\varphi^2 = \partial_\varphi^2 + \sin\theta\cos\theta\,\partial_\theta
\end{gather*}$$

Note that $h_{\mu\nu}$ is symmetric; we just didn't write the lower parts for ease of reading. A standard choice to make calculations easier is the Regge-Wheeler gauge, which simplifies leaves $20\rightarrow 10$ nonzero components in $h_{\mu\nu}^\text{even}$ and $8\rightarrow 4$ nonzero components in $h_{\mu\nu}^\text{odd}$.
$$\mathcal H_0 = \mathcal H_1 = \mathcal G = h_2 = 0$$

The idea is to substitute each perturbation type into the Fierz-Pauli action and examine the EoM solutions.

### 2.2 Zerilli Action for Even Perturbations
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

<span style="color:var(--reddish)"><i class="bi bi-exclamation-triangle"></i></span>&nbsp; This is a part I'm working on...I tried using xAct for the tensor reduction, but it kept crashing. I'll keep working on it, but for now I'll take Rodríguez et al (2026)'s word for it that you get $S_\text{FP}\sim \int dt dr \ \mathcal L_\text{even/odd}$, where
$$\begin{align*}
    \mathcal L_\text{even} &= \Delta\mathcal K'(\mathcal K' - 2H_0') - \frac{r^4}{\Delta}\dot{\mathcal K} (\dot{\mathcal K} + 2\dot H_2) + 4r\dot H_1(r\mathcal K' - H_2) + \Delta'\mathcal K H_2' + \frac{2\Delta}{r}H_0'H_2 \\
    &\quad + (2r - 3r_s)\left(\frac{2r^2}{\Delta}\dot H_1 - H_0'\right)\mathcal K + H_2^2 + l(l+1)\left(H_1^2 - H_0H_2 - H_0\mathcal K + H_2\mathcal K\right) \\
    \mathcal L_\text{odd} &= l(l+1)\left[r^4(\dot h_1 - h_0')^2 + (l+2)(l-1)\left(\frac{r^4}{\Delta}h_0^2 - \Delta h_1^2\right)\right]
\end{align*}$$

Dots are $\partial_t$ and primes are $\partial_r$. $r_s$ is the Schwarzschild radius and $\Delta = r^2 - 2Mr$. Note the $l$ factors that appear due to spherical harmonics. <u>The next two sections make heavy use of Rodríguez et al (2026).</u>

For the even sector, we can recognize that

1. $\dot H_0$ and $H_1'$ don't appear in the Lagrangian. The Euler-Lagrange equations for $H_0'$ and $\dot H_1$ introduce substitutions that simplify the independent fields in the Lagrangian.
$$\begin{align*}
    \frac{\partial \mathcal L}{\partial H_0}-\frac{d}{dr}\frac{\partial \mathcal L}{\partial H_0'} = 0 \quad&\longrightarrow\quad\partial_r\left[2\Delta\left(\mathcal K' - \frac{H_2}{r}\right) + (2r-3r_s)\mathcal K\right]-l(l+1)(H_2+\mathcal K) = 0 \\
    \frac{\partial \mathcal L}{\partial H_1}-\frac{d}{dt}\frac{\partial \mathcal L}{\partial \dot H_1} = 0 \quad&\longrightarrow\quad l(l+1)H_1 = 2r(r\dot{\mathcal K'} - \dot H_2) + \frac{2r-3r_s}{f}\dot{\mathcal K}
\end{align*}$$

2. To get rid of the $\mathcal K'$, introduce an auxiliary field $\psi$ satisfying
$$H_2 = \psi + \left(r\partial_r - \frac{\Lambda}{2f}\right)\mathcal K \quad ,\quad\Lambda = (l+2)(l-1)+\frac{3r_s}{r}$$

3. Simplify the Euler-Lagrange equation and canonically normalize by redefining $\psi$ so that the kinetic & gradient terms have coefficient $1/2$. This is done using tortoise coordinates $dr = f(r)dr_*$.

The resulting Zerilli action for even perturbations is given by the Lagrangian:
$$\boxed{
    \begin{gather*}
        \mathcal L_\text{even} = -\frac 1 2 (\partial_t\Psi_+)^2 + \frac 1 2 (\partial_{r_*}\Psi_+)^2 - \frac 1 2 V_+\Psi_+^2 \\
        V_+(r) = \frac{f}{3r^2}\left(\Lambda + \frac{2(l+2)^2(l-1)^2(1 + l(l+1))}{\Lambda^2}\right)
    \end{gather*}
}$$

### 2.3 Regge-Wheeler Action for Odd Perturbations
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

The steps are the same as 2.2, but with $\mathcal L_\text{odd}$.

1. $\dot h_0$, $h_1'$ don't appear in the Lagrangian. The Euler-Lagrange equations for $h_0'$ and $\dot h_1$ introduce substitutions.
$$\begin{align*}
    \frac{\partial \mathcal L}{\partial h_0} - \frac{d}{dr}\frac{\partial \mathcal L}{\partial h_0'} = 0\quad&\longrightarrow\quad 2l(l+1)(l+2)(l-1)\frac{r^4}{\Delta}h_0 + \frac{d}{dr}\left[2l(l+1)r^4(\dot h_1 - h_0')\right] = 0 \\
    \frac{\partial \mathcal L}{\partial h_1} - \frac{d}{dt}\frac{\partial \mathcal L}{\partial \dot h_1} = 0\quad&\longrightarrow\quad -2l(l+1)(l+2)(l-1)\Delta h_1 - \frac{d}{dt}\left[2l(l+1)r^4(\dot h_1 - h_0')\right] = 0
\end{align*}$$

2. $(\dot h_0 - h_1')$ appears in both equations, suggesting that $h_0$, $h_1$ can be packaged into a single field. Removing auxiliary fields and performing appropriate rescalings (see Rodríguez et al. 2026; p. 80), the resulting Regge-Wheeler action for odd perturbations is given by the Lagrangian:
$$\boxed{
    \begin{gather*}
        \mathcal L_\text{odd} = -\frac 1 2 (\partial\Psi_-)^2 + \frac 1 2 (\partial_{r_*}\Psi_-)^2 - \frac 1 2V_-\Psi_-^2 \\
        V_-(r) = f\left(\frac{l(l+1)}{r^2} - \frac{3r_s}{r}\right)
    \end{gather*}
}$$

<span style="color:var(--reddish)"><i class="bi bi-exclamation-triangle"></i></span>&nbsp; Note that both the Zerilli and Regge-Wheeler actions are integrated over $t$ and $r_*$, where $r_*$ is the tortoise coordinate $dr = f(r)dr_*$.

## 3. Chandrasekhar Duality
<hr style="width:70%; margin-top: 10px; margin-bottom: 10px">

The Zerilli variable $\Psi_+$ and the Regge-Wheeler variable $\Psi_-$ both satisfy a Schrodinger-like equation:
$$(\partial_t^2 - \partial_{r_*})^2\Psi_\pm = V_\pm(r)\Psi_\pm$$

$V_+$ and $V_-$ are very messy, so we could leave it at that. But in 1975, S. Chandrasekhar and S. Detweiler noticed that these two very different $V$ can be expressed in terms of a constant $\beta$ and a **superpotential** $W$:
$$\begin{gather*}
    V_\pm = W^2 \mp \partial_{r_*}W + \beta \\
    W(r) = \partial_{r_*}\ln\Lambda -\sqrt{-\beta} \quad,\quad \beta = -\left(\frac{(l-1)l(l+1)(l+2)}{6r_s}\right)^2
\end{gather*}$$

This is called *Chandrasekhar duality.* It's a kind of Darboux transformation for the Schrodinger-like differential equation. Among other things, one of the implications of Chandrasekhar duality is that the even & odd quasinormal modes have the same spectrum of frequencies.

Physical implications aside, this is a great example of symmetry-searching in physics. Strange relationships between seemingly different objects can enrich theories.

## Appendix: xAct Code for 2.2 & 2.3
This is the code I used in a failed attempt to automatically do the Fierz-Pauli tensor algebra. I isolated it to just the $(\nabla_\rho h_{\mu\nu})(\nabla^\rho h^{\mu\nu})$ term, but it kept crashing. If anyone can tell me how to speed it up, I owe you a coffee.

Requires <a href="https://josmar493.dreamhosters.com/" target="_blank">xAct for Mathematica</a>.

{% raw %}
```mathematica
<< xAct`xCoba`

(* Schwarzschild metric *)
DefManifold[M, 4, {a, b, c, d, e, f}]
DefChart[ch, M, {0, 1, 2, 3}, {t[], r[], th[], ph[]}]

DefMetric[-1, g[-a, -b], CD, PrintAs -> "g"]
DefConstantSymbol[m, PrintAs -> "M"]

f[r_] := 1 - 2 m/r
gMat = {
    {-f[r[]], 0, 0, 0},
    {0, 1/f[r[]], 0, 0},
    {0, 0, r[]^2, 0},
    {0, 0, 0, r[]^2 Sin[th[]]^2}
};
MetricInBasis[g, -ch, gMat]
MetricCompute[g, ch, All]

(* The odd-sector perturbation tensor *)
(* Define specific components in chart ch *)
hAxialMat = {
   {0, 0, 0, h0[t[], r[]] Sin[th[]] D[Y[th[]], th[]]},
   {0, 0, 0, h1[t[], r[]] Sin[th[]] D[Y[th[]], th[]]},
   {0, 0, 0, 0},
   {0, 0, 0, 0}
   };
h = CTensor[hAxialMat, {-ch, -ch}]
 
(* First step hangs *)
(* Might be a mistake to mix CD and CTensor? *)
expr = CD[-c][h[-a, -b]] CD[c][h[a, b]]; // AbsoluteTiming
expr1 = expr // ToCanonical; // AbsoluteTiming
expr2 = expr1 // ContractMetric; // AbsoluteTiming
expr3 = expr2 // ToBasis[ch]; // AbsoluteTiming
expr4 = expr3 // TraceBasisDummy; // AbsoluteTiming
expr5 = expr4 // ToValues; // AbsoluteTiming
expr6 = expr5 // Simplify; // AbsoluteTiming
```
{% endraw %}

🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉 New Year 🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉 
