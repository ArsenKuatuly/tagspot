
const cardTemplate = document.querySelector('#card-template').content;

const cardsContainer = document.querySelector('.places__list');


function createCard(cardData) {
    const card = cardTemplate.querySelector('.card').cloneNode(true);

    card.querySelector('.card__title').textContent = cardData.name;

    const img = card.querySelector('.card__image');
    img.src = cardData.link;


    card.querySelector('.card__delete-button')
        .addEventListener('click', () => card.remove());

    card.querySelector('.card__like-button').addEventListener('click', () =>
        card.classList.add('card__like-button_active')
        );

    cardsContainer.append(card);
}

initialCards.forEach(createCard);











