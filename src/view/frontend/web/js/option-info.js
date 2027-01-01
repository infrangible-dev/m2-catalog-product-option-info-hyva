/**
 * Moves the info boxes to their custom options, and opens them with the mouse, the keyboard or a touch.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const wrapper = document.querySelector('#product-options-wrapper');
    let openInfo = null,
        openSource = '';

    if (!wrapper) {
        return;
    }

    /**
     * Closes the open info box.
     *
     * @param {String} [source] only closes an info box that was opened with this source
     */
    function close(source) {
        if (openInfo && (!source || source === openSource)) {
            openInfo.style.display = 'none';
            openInfo = null;
            openSource = '';
        }
    }

    /**
     * Opens an info box, and closes the one that was open before.
     *
     * @param {HTMLElement} info
     * @param {String} source
     */
    function open(info, source) {
        close();
        info.style.display = 'block';
        openInfo = info;
        openSource = source;
    }

    /**
     * Moves an info box to its option, and opens it with an element.
     *
     * @param {HTMLElement} option
     * @param {HTMLElement} trigger
     * @param {HTMLElement} focusElement the element for the keyboard
     * @param {HTMLElement} info
     */
    function addInfo(option, trigger, focusElement, info) {
        const dialog = document.createElement('div'),
            describedBy = focusElement.getAttribute('aria-describedby');

        dialog.className = 'product-option-info-dialog';
        dialog.append(info);
        option.classList.add('product-option-info');
        option.append(dialog);

        trigger.classList.add('product-option-info-trigger');
        focusElement.setAttribute('aria-describedby', (describedBy ? describedBy + ' ' : '') + info.id);

        trigger.addEventListener('pointerenter', function (event) {
            if (event.pointerType !== 'touch') {
                open(info, 'pointer');
            }
        });
        trigger.addEventListener('pointerleave', function (event) {
            if (event.pointerType !== 'touch') {
                close('pointer');
            }
        });
        trigger.addEventListener('pointerup', function (event) {
            if (event.pointerType === 'touch') {
                open(info, 'touch');
            }
        });
        focusElement.addEventListener('focus', function () {
            if (focusElement.matches(':focus-visible')) {
                open(info, 'focus');
            }
        });
        focusElement.addEventListener('blur', () => close('focus'));
    }

    document.querySelectorAll('.option-info, .option-value-info').forEach(function (info) {
        const match = /^option-(?:value-)?info-(\d+)(?:-(\d+))?$/.exec(info.id),
            option = match ? wrapper.querySelector('#product-option-' + match[1]) : null,
            input = option && match[2] ? option.querySelector('input[value="' + match[2] + '"]') : null,
            label = option && !match[2] ? option.querySelector('label') : null;

        if (label) {
            label.tabIndex = 0;
            addInfo(option, label, label, info);
        } else if (input) {
            addInfo(option, input.closest('.choice') || input.parentElement, input, info);
        }
    });

    // the next touch closes the info box, except for one of its links
    document.addEventListener('pointerdown', function (event) {
        if (openSource === 'touch' && !(event.target.closest('a') && openInfo.contains(event.target))) {
            close();
        }
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            close();
        }
    });
}());
