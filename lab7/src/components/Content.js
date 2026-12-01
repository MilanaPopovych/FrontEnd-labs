import React, { Component } from "react";

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isEighthActive: false,
            isNinthActive: false
        };
    }

    toggleEighth = () => {
        this.setState((prevState) => ({
            isEighthActive: !prevState.isEighthActive
        }));
    };

    toggleNinth = () => {
        this.setState((prevState) => ({
            isNinthActive: !prevState.isNinthActive
        }));
    };

    render() {
        const { isEighthActive, isNinthActive } = this.state;

        return (
            <main>
                <p>Хоббі:</p>
                <ul>
                    <li>Малювання</li>
                    <li
                        id="eighth-element"
                        className={isEighthActive ? "active-first" : ""}
                        onClick={this.toggleEighth}
                    >
                        Спорт
                    </li>
                    <li
                        className={isNinthActive ? "active-second" : ""}
                        onClick={this.toggleNinth}
                    >
                        Читання
                    </li>
                    <li>Комп&apos;ютерні ігри</li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li>Спіймай мене, якщо зможеш (2001)</li>
                    <li>500 днів літа (2009)</li>
                    <li>Вбивство у &quot;Східному експресі&quot; (2017)</li>
                </ol>

                <p>
                    Вале́нсія — адміністративний центр автономної спільноти
                    Валенсія та однойменної провінції Іспанії. Третє за кількістю
                    жителів місто Іспанії після Мадриду і Барселони. <br />
                    Площа муніципалітету — 134,6 км<sup>2</sup>. Відстань від
                    Валенсії до Барселони та до Мадриду становить близько 350
                    км. <br />
                    Населення міста становить близько 814,2 тис. осіб, що
                    становить 18 % усього населення автономної спільноти
                    Валенсія.
                </p>
            </main>
        );
    }
}

export default Content;