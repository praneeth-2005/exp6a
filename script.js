$(document).ready(function() {
    $('#place-order-btn').click(function() {
        let totalPrice = 0;
        
        // Loop through all input fields with the 'data-price' attribute
        $('.order-form input[type="number"]').each(function() {
            // Get the price and quantity for the current cake
            const price = parseFloat($(this).data('price'));
            const quantity = parseInt($(this).val());
            
            // Check if quantity is a valid number
            if (!isNaN(quantity) && quantity > 0) {
                totalPrice += price * quantity;
            }
        });
        
        // Update the total price on the page
        $('#total-price').text(totalPrice.toFixed(0)); // Format to 0 decimal places
    });
});