# server/scripts/ler_gabarito.py
import sys
import json
import cv2
import numpy as np


def ler_gabarito(caminho_imagem, numero_questoes):
    img = cv2.imread(caminho_imagem)
    if img is None:
        return {"erro": "Imagem não encontrada"}

    # Redimensiona para padronizar a detecção (largura máxima 1000px)
    altura, largura = img.shape[:2]
    if largura > 1000:
        escala = 1000.0 / largura
        img = cv2.resize(img, (1000, int(altura * escala)))

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Binarização adaptativa para lidar com sombras e iluminação irregular
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    thresh = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)[1]

    # Fecha pequenos buracos nas marcações à caneta
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    thresh = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel, iterations=2)

    contornos, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    circulos = []
    for c in contornos:
        area = cv2.contourArea(c)
        perimetro = cv2.arcLength(c, True)
        if perimetro == 0:
            continue

        (x, y), r = cv2.minEnclosingCircle(c)
        circularidade = 4 * np.pi * (area / (perimetro * perimetro))

        # Filtro ajustável para bolhas de gabarito
        if 8 < r < 35 and 0.65 < circularidade <= 1.25 and area > 80:
            circulos.append((int(x), int(y), int(r)))

    if not circulos:
        return {"erro": "Nenhum círculo detectado"}

    # Agrupa círculos em linhas (questões) com base na coordenada Y
    circulos.sort(key=lambda c: c[1])
    linhas = []
    for c in circulos:
        if not linhas:
            linhas.append([c])
        else:
            media_y = np.mean([item[1] for item in linhas[-1]])
            if abs(c[1] - media_y) < 20:  # tolerância vertical
                linhas[-1].append(c)
            else:
                linhas.append([c])

    letras = ['A', 'B', 'C', 'D', 'E']
    respostas = []

    for linha in linhas:
        # Ordena da esquerda para a direita
        linha.sort(key=lambda c: c[0])
        if len(linha) < 2:
            continue

        # Se houver mais de 5 círculos na linha, pega os 5 mais prováveis
        if len(linha) > 5:
            linha = linha[:5]

        intensidades = []
        for (x, y, r) in linha:
            mascara = np.zeros(gray.shape, dtype=np.uint8)
            cv2.circle(mascara, (x, y), max(1, int(r * 0.8)), 255, -1)
            media = cv2.mean(gray, mask=mascara)[0]
            intensidades.append(media)

        # O círculo mais escuro é o marcado
        idx_marcado = int(np.argmin(intensidades))
        respostas.append(letras[idx_marcado] if idx_marcado < len(letras) else '')

    while len(respostas) < numero_questoes:
        respostas.append('')

    return {"respostas": respostas[:numero_questoes]}


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(json.dumps({"erro": "Uso: ler_gabarito.py <imagem> <numero_questoes>"}))
        sys.exit(1)

    caminho = sys.argv[1]
    try:
        n = int(sys.argv[2])
    except ValueError:
        n = 70

    resultado = ler_gabarito(caminho, n)
    print(json.dumps(resultado))