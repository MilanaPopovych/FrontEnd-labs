import React, { useState } from "react";

const IMAGE_SRC =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Valencia%2C_Ciudad_de_las_Ciencias_y_de_las_Artes.jpg/1280px-Valencia%2C_Ciudad_de_las_Ciencias_y_de_las_Artes.jpg";
const IMAGE_ALT = "Музей 'Місто мистецтв і наук' у Валенсії, Іспанія";
const LINK_HREF = "https://www.visitvalencia.com/";

const INITIAL_WIDTH = 600;
const STEP = 60;
const MIN_WIDTH = 180;
const MAX_WIDTH = 760;

function Image() {
    const [isVisible, setIsVisible] = useState(true);
    const [width, setWidth] = useState(INITIAL_WIDTH);

    const handleAdd = () => {
        if (!isVisible) {
            setIsVisible(true);
            setWidth(INITIAL_WIDTH);
        }
    };

    const handleZoomIn = () => {
        if (isVisible && width + STEP <= MAX_WIDTH) {
            setWidth((prevWidth) => prevWidth + STEP);
        }
    };

    const handleZoomOut = () => {
        if (isVisible && width - STEP >= MIN_WIDTH) {
            setWidth((prevWidth) => prevWidth - STEP);
        }
    };

    const handleRemove = () => {
        setIsVisible(false);
    };

    return (
        <div>
            <div id="image-container">
                {isVisible && (
                    <a
                        href={LINK_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="city-link"
                    >
                        <img
                            id="city-image"
                            src={IMAGE_SRC}
                            alt={IMAGE_ALT}
                            style={{ width: `${width}px` }}
                        />
                    </a>
                )}
            </div>

            <div className="controls">
                <button type="button" onClick={handleAdd}>
                    Додати
                </button>
                <button type="button" onClick={handleZoomIn}>
                    Збільшити
                </button>
                <button type="button" onClick={handleZoomOut}>
                    Зменшити
                </button>
                <button type="button" onClick={handleRemove}>
                    Видалити
                </button>
            </div>
        </div>
    );
}

export default Image;