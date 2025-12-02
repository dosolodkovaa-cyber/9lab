document.addEventListener('DOMContentLoaded', function() {

    const modal = document.getElementById('modal');
    const modalData = document.getElementById('modalData');
    const closeBtn = document.querySelector('.close');

    function openModal(data) {
        modalData.innerHTML = data;
        modal.style.display = 'block';
    }
    
    function closeModal() {
        modal.style.display = 'none';
    }

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    const productForm = document.getElementById('productForm');
    
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();

        clearProductErrors();

        const isValid = validateProductForm();
        
        if (isValid) {
            const formData = {
                productName: document.getElementById('productName').value.trim(),
                productEmail: document.getElementById('productEmail').value.trim(),
                productPhone: document.getElementById('productPhone').value.trim(),
                productType: document.getElementById('productType').value,
                productDescription: document.getElementById('productDescription').value.trim(),
                productAgree: document.getElementById('productAgree').checked
            };

            displayProductData(formData);

            productForm.reset();
        }
    });

    function validateProductForm() {
        let isValid = true;

        const productName = document.getElementById('productName').value.trim();
        if (!productName) {
            showProductError('productNameError', 'Название продукта обязательно для заполнения');
            isValid = false;
        } else if (productName.length < 2) {
            showProductError('productNameError', 'Название должно содержать минимум 2 символа');
            isValid = false;
        }

        const productEmail = document.getElementById('productEmail').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!productEmail) {
            showProductError('productEmailError', 'Email обязателен для заполнения');
            isValid = false;
        } else if (!emailRegex.test(productEmail)) {
            showProductError('productEmailError', 'Введите корректный email адрес');
            isValid = false;
        }

        const productPhone = document.getElementById('productPhone').value.trim();
        const phoneRegex = /^\+7\s?[\(]?[0-9]{3}[\)]?\s?\d{3}[-]?\d{2}[-]?\d{2}$/;
        if (!productPhone) {
            showProductError('productPhoneError', 'Телефон обязателен для заполнения');
            isValid = false;
        } else if (!phoneRegex.test(productPhone)) {
            showProductError('productPhoneError', 'Введите телефон в формате +7 (999) 999-99-99');
            isValid = false;
        }

        const productType = document.getElementById('productType').value;
        if (!productType) {
            showProductError('productTypeError', 'Выберите тип услуги');
            isValid = false;
        }
   
        const productAgree = document.getElementById('productAgree').checked;
        if (!productAgree) {
showProductError('productAgreeError', 'Необходимо согласие с условиями обработки данных');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showProductError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }
    
    function clearProductErrors() {
        const errorElements = document.querySelectorAll('#productForm .error-message');
        errorElements.forEach(element => {
            element.textContent = '';
        });
    }
    
    function displayProductData(data) {
        const serviceTypes = {
            'consultation': 'Консультация',
            'development': 'Разработка',
            'design': 'Дизайн',
            'support': 'Поддержка'
        };
        
        const output = `
            <h3>✅ Заказ продукта/услуги принят!</h3>
            <div class="modal-data-item">
                <strong>Название:</strong> ${data.productName}
            </div>
            <div class="modal-data-item">
                <strong>Email:</strong> ${data.productEmail}
            </div>
            <div class="modal-data-item">
                <strong>Телефон:</strong> ${data.productPhone}
            </div>
            <div class="modal-data-item">
                <strong>Тип услуги:</strong> ${serviceTypes[data.productType] || data.productType}
            </div>
            <div class="modal-data-item">
                <strong>Описание:</strong> ${data.productDescription || 'Не указано'}
            </div>
            <div class="modal-success-message">
                Спасибо за заказ! Наш менеджер свяжется с вами в течение 30 минут.
            </div>
        `;
        
        openModal(output);
    }
    const callbackForm = document.getElementById('callbackForm');
    
    callbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        

        if (this.checkValidity()) {
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                topic: formData.get('topic')
            };
            

            displayCallbackData(data);

            callbackForm.reset();
        } else {
            console.log('Форма невалидна');
        }
    });
    
    function displayCallbackData(data) {
        const output = `
            <h3>✅ Запрос обратного звонка принят!</h3>
            <div class="modal-data-item">
                <strong>Имя:</strong> ${data.name}
            </div>
            <div class="modal-data-item">
                <strong>Email:</strong> ${data.email}
            </div>
            <div class="modal-data-item">
                <strong>Телефон:</strong> ${data.phone}
            </div>
            <div class="modal-data-item">
                <strong>Тема:</strong> ${data.topic}
            </div>
            <div class="modal-success-message">
                Мы перезвоним вам в течение 15 минут!
            </div>
        `;
        
        openModal(output);
    }

    const demoButton = document.getElementById('demoButton');
    let isChanged = false;
    
    demoButton.addEventListener('click', function() {
        if (!isChanged) {
            this.style.backgroundColor = '#ff9800';
            this.style.color = 'white';
            this.style.transform = 'scale(1.1)';
this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.3)';
            this.textContent = 'Стили изменены!';
            isChanged = true;

            openModal(`
                <h3>🎨 Демонстрация изменения CSS</h3>
                <p>Стили кнопки были изменены с помощью JavaScript:</p>
                <div class="modal-data-item">
                    <strong>Изменения:</strong>
                </div>
                <ul>
                    <li>Цвет фона изменен на оранжевый</li>
                    <li>Цвет текста изменен на белый</li>
                    <li>Добавлено увеличение на 10%</li>
                    <li>Добавлена тень</li>
                    <li>Текст кнопки изменен</li>
                </ul>
                <div class="modal-info-message">
                    Нажмите еще раз чтобы вернуть исходные стили
                </div>
            `);
        } else {
            this.style.backgroundColor = '';
            this.style.color = '';
            this.style.transform = '';
            this.style.boxShadow = '';
            this.textContent = 'Узнать больше...';
            isChanged = false;
        }
    });
    
    const heroTitle = document.querySelector('.hero-tittle');
    let titleChanged = false;
    
    heroTitle.addEventListener('click', function() {
        if (!titleChanged) {
            this.style.color = '#ff6b6b';
            this.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
            this.style.transform = 'rotate(-2deg)';
            this.style.transition = 'all 0.3s ease';
            titleChanged = true;
        } else {
            this.style.color = '';
            this.style.textShadow = '';
            this.style.transform = '';
            titleChanged = false;
        }
    });
});