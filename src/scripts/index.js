import { initialCards } from "./cards.js";

document.addEventListener("DOMContentLoaded", () => {

    const cardTemplate = document.querySelector("#card-template")?.content;
    const cardsContainer = document.querySelector(".places__list");
    if (!cardTemplate || !cardsContainer) return;

    function createCard(cardData, handleImageClick) {

        const card = cardTemplate.querySelector(".card").cloneNode(true);

        card.querySelector(".card__title").textContent = cardData.name;

        const img = card.querySelector(".card__image");
        img.src = cardData.link;
        img.alt = cardData.name;

        img.addEventListener("click", () => {
            handleImageClick(cardData);
        });


        card.querySelector(".card__delete-button").addEventListener("click", () => card.remove());

        const likeBtn = card.querySelector(".card__like-button");

        likeBtn.addEventListener("click", () => {
            likeBtn.classList.toggle("card__like-button_is-active");
        });


        cardsContainer.prepend(card);
    }

    initialCards.forEach((card) => {
        createCard(card, handleImageClick);
    });



    const editBtn = document.querySelector(".profile__edit-button");


    const editPopup = document.querySelector(".popup_type_edit");


    const closeBtn = editPopup?.querySelector(".popup__close");


    const form = editPopup?.querySelector(".popup__form");
    const nameInput = editPopup?.querySelector('input[name="name"]');
    const aboutInput = editPopup?.querySelector('input[name="description"]');


    const profileName = document.querySelector(".profile__title");
    const profileAbout = document.querySelector(".profile__description");

    const addBtn = document.querySelector(".profile__add-button");
    const addPopup = document.querySelector(".popup_type_new-card");

    const addForm = addPopup?.querySelector('form[name="new-place"]');
    const placeNameInput = addPopup?.querySelector('input[name="place-name"]');
    const linkInput = addPopup?.querySelector('input[name="link"]');


    document.querySelectorAll(".popup").forEach((popup) => {
        const btn = popup.querySelector(".popup__close");
        btn?.addEventListener("click", () => closePopup(popup));
    });


    document.querySelectorAll(".popup").forEach((popup) => {
        popup.addEventListener("click", (evt) => {
            if (evt.target === popup) {
                closePopup(popup);
            }
        });
    });


    function handleEscClose(evt) {
        if (evt.key === "Escape") {
            const openedPopup = document.querySelector(".popup.popup_is-opened");
            if (openedPopup) {
                closePopup(openedPopup);
            }
        }
    }

    const imagePopup = document.querySelector(".popup_type_image");
    const popupImage = imagePopup?.querySelector(".popup__image");
    const popupCaption = imagePopup?.querySelector(".popup__caption");

    function handleImageClick(cardData) {
        popupImage.src = cardData.link;
        popupImage.alt = cardData.name;
        popupCaption.textContent = cardData.name;

        openPopup(imagePopup);
    }



    addBtn.addEventListener("click", () => {
        openPopup(addPopup);
    });

    function openPopup(popup) {
        popup.classList.add("popup_is-opened");

        document.addEventListener("keydown", handleEscClose);
    }

    function closePopup(popup) {
        popup.classList.remove("popup_is-opened");

        document.removeEventListener("keydown", handleEscClose);
    }


    editBtn.addEventListener("click", () => {
        nameInput.value = profileName.textContent;
        aboutInput.value = profileAbout.textContent;
        openPopup(editPopup);
    });


    closeBtn.addEventListener("click", () => {
        closePopup(editPopup);
    });

    addForm?.addEventListener("submit", (evt) => {
        evt.preventDefault();

        createCard(
            {
                name: placeNameInput.value,
                link: linkInput.value,
            },
            handleImageClick
        );

        closePopup(addPopup);
        addForm.reset();
    });



    form.addEventListener("submit", (evt) => {
        evt.preventDefault();

        profileName.textContent = nameInput.value;
        profileAbout.textContent = aboutInput.value;

        closePopup(editPopup);
    });


});
