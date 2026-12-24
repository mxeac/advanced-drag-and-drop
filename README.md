# Advanced Drag & Drop

Adds transactional item, object, and vehicle transfers to Foundry Virtual Tabletop's dnd5e system.

## Requirements

- Foundry Virtual Tabletop 14
- dnd5e 6.0.6 or later

## Installation

Use this manifest URL in Foundry's module installer:

https://github.com/mxeac/advanced-drag-and-drop/releases/latest/download/module.json

Enable **Advanced Drag & Drop** in the world and reload the world.

## Features

### Transfer Mode

Press the configured **Transfer** key (`V` by default) to toggle transfer mode. A notification confirms whether Transfer is **ON** or **OFF**.

While Transfer is active:

- Drag items between actor inventories, containers, and vehicle cargo.
- Move physical item stacks, with a quantity prompt when only part of a stack is transferred.
- Drop physical items onto the canvas as item-backed object tokens.
- Transfer vehicle crew and passengers between vehicle areas and the canvas.
- View transfer previews and destination highlights during the drag.

Hold **Shift** while dragging to bypass grid snapping. Normal Foundry drag-and-drop behavior remains available while Transfer is off.

Transfers validate ownership and destinations before starting, then roll back document changes if the operation cannot be completed.

### Item-Backed Objects

Physical items placed on the canvas are represented by object tokens while retaining their source item and contents.

Object properties include:

- Armor Class
- Hit points and damage threshold
- Size
- Damage resistances, immunities, vulnerabilities, and modifications
- Physical damage bypasses
- Condition immunities
- Object artwork and token artwork

Placed objects automatically fail saving throws because they have no ability scores.

### Linked Object Data

An item-backed object token can be linked to its source world Item. Linked object data is shared with the source item and its other linked tokens, including supported item contents and object properties.

Turning linking off gives that token independent object data.

### Vehicle Cargo

Dragging an item onto a vehicle can add it as cargo. Containers retain their contents, and transferring cargo preserves the item data needed to place the object again later.

Vehicle crew and passenger entries can also be transferred back to the canvas as tokens.

### Sheet Integration

Physical item sheets gain:

- Object property controls
- Resistance and immunity configuration
- Item and token artwork controls
- Prototype token configuration

The module integrates with standard dnd5e sheets and Tidy5e sheets.

## Permissions

Transfers require ownership of the source and destination and the Foundry permissions needed to create, update, or delete the affected documents. Placing objects on the canvas also requires token-creation permission.

Linked object operations require ownership of the source world Item. Object tokens are tied to their source Item and cannot be changed into a character, creature, or other Actor token.
