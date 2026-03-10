function seaDetails() {
    const TICPRICE = Number (250.00);
    const ADMFEE = Number (50.00);
    let ticqty = Number (document.getElementById("ticqty").value);
    let subtotal = Number (TICPRICE * ticqty);
    let turtle = Number (subtotal + ADMFEE);

    document.getElementById("subt").innerText = subtotal;
    document.getElementById("total").innerText = turtle;
}