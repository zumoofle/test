const orderForm = document.getElementById('orderForm');
const whatsappButton = document.querySelector('.whatsapp-float');
const quantityInput = document.getElementById('customerQuantity');
const deliverySelect = document.getElementById('customerDelivery');
const discountAmountEl = document.getElementById('discountAmount');
const subtotalAmountEl = document.getElementById('subtotalAmount');
const deliveryAmountEl = document.getElementById('deliveryAmount');
const totalAmountEl = document.getElementById('totalAmount');
const discountNoteEl = document.querySelector('.discount-note');

const UNIT_PRICE = 990;

function parseDeliveryPrice() {
  const selected = deliverySelect.options[deliverySelect.selectedIndex];
  return selected && selected.dataset.price ? Number(selected.dataset.price) : 0;
}

function updateOrderTotal() {
  const quantity = Math.max(1, Number(quantityInput.value) || 1);
  const deliveryPrice = parseDeliveryPrice();
  const itemTotal = UNIT_PRICE * quantity;
  const discount = quantity >= 2 ? Math.round(itemTotal * 0.2) : 0;
  const subtotal = itemTotal - discount;
  const totalPrice = subtotal + deliveryPrice;

  discountAmountEl.textContent = `৳${discount}`;
  subtotalAmountEl.textContent = `৳${subtotal}`;
  deliveryAmountEl.textContent = `৳${deliveryPrice}`;
  totalAmountEl.textContent = `৳${totalPrice}`;
  discountNoteEl.textContent = quantity >= 2
    ? `${quantity} টি নির্বাচনের কারণে ২০% ছাড় প্রয়োগ হয়েছে।`
    : '২টি নিলে ২০% ছাড় প্রযোজ্য।';

  return totalPrice;
}

quantityInput.addEventListener('input', updateOrderTotal);
deliverySelect.addEventListener('change', updateOrderTotal);

orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const address = document.getElementById('customerAddress').value.trim();
  const category = document.getElementById('customerCategory').value;
  const color = document.getElementById('customerColor').value;
  const delivery = deliverySelect.value;
  const size = document.getElementById('customerSize').value;
  const quantity = Math.max(1, Number(quantityInput.value) || 1);
  const totalPrice = updateOrderTotal();

  if (!name || !phone || !address || !quantity || !delivery) {
    alert('অর্ডার নিশ্চিত করার আগে অনুগ্রহ করে সমস্ত প্রয়োজনীয় তথ্য পূরণ করুন।');
    return;
  }

  const message = `🛒 নতুন অর্ডার - Buy Different\n\n👤 নাম: ${name}\n\n📞 ফোন: ${phone}\n\n📍 ঠিকানা: ${address}\n\n👕 বিভাগ: ${category}\n\n🎨 রঙ: ${color}\n\n🚚 ডেলিভারি চার্জ: ${delivery}\n\n📏 সাইজ: ${size}\n\n🔢 পরিমাণ: ${quantity}\n\n💰 মোট মূল্য: ৳${totalPrice}\n\nআমার অর্ডার নিশ্চিত করুন।`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/8801915647290?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
});

updateOrderTotal();

const mainProductImage = document.getElementById('mainProductImage');
const galleryThumbs = document.querySelectorAll('.gallery-thumb');
const galleryImages = Array.from(galleryThumbs).map((thumb) => thumb.dataset.src).filter(Boolean);
let currentGalleryIndex = 0;
let galleryInterval;

function setGallerySlide(index) {
  if (!mainProductImage || !galleryImages.length) return;

  currentGalleryIndex = index % galleryImages.length;
  const nextSrc = galleryImages[currentGalleryIndex];
  mainProductImage.src = nextSrc;

  galleryThumbs.forEach((item) => {
    item.classList.toggle('active', item.dataset.src === nextSrc);
  });
}

function startGalleryRotation() {
  galleryInterval = setInterval(() => {
    setGallerySlide(currentGalleryIndex + 1);
  }, 3000);
}

function resetGalleryRotation() {
  clearInterval(galleryInterval);
  startGalleryRotation();
}

galleryThumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    setGallerySlide(index);
    resetGalleryRotation();
  });
});

setGallerySlide(0);
startGalleryRotation();

const baseMessage = encodeURIComponent('হাই, আমি Buy Different রেইনকোট অর্ডার করতে চাই।');
whatsappButton.setAttribute('href', `https://wa.me/8801915647290?text=${baseMessage}`);
