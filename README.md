# Infrangible Catalog Product Option Info Hyvä

Shows the info boxes of custom options and their values in stores with a Hyvä theme, like
[Catalog Product Option Info](https://www.infrangible.dev/modules/catalog-product-option-info) in Luma.

## Features

- The box of an option opens at its title, the box of a value at the radio button or the checkbox.
- The boxes open with the mouse, by touch and with the keyboard. The key "Escape" closes them.
- On large screens, they are beside the options.

## How it works

The texts, the images and their fields in the admin are in the base module. This module replaces its template for the product
page, and adds the script and the styles. It works with the CSP version of the theme, too.

Hyvä shows lists as normal drop-downs of the browser, whose entries cannot open info boxes. Use radio buttons or checkboxes
for values with info boxes.

## Configuration

There are no settings. The data is entered at the custom options of a product, see the base module.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-option-info` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-option-info-hyva
bin/magento module:enable Infrangible_CatalogProductOptionInfoHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Catalog Product Option Info Hyvä is licensed under the MIT License - see the LICENSE file for details.
