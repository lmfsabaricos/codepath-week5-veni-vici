# Web Development Project 4 - *Veni Vici*

Submitted by: **Louis Miguel Sabaricos**

This web app: **Randomly discovers cat breeds using The Cat API. Users can view one cat at a time, see its breed, origin, temperament, and life span, and click attributes to add them to a ban list. The app skips banned breeds/origins and keeps a session history of discovered cats.**

Time spent: **8 hours in total**

## Required Features

The following **required** functionality is completed: 

- [x] Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data  
- [x] Only one item/data from API call response is viewable at a time and at least one image is displayed per API call  
- [x] API call response results appear random to the user  
- [x] Clicking on a displayed value for one attribute adds it to a displayed ban list  
- [x] Attributes on the ban list prevent further images/API results with that attribute from being displayed  

The following **optional** features are implemented:

- [x] Multiple types of attributes (Breed + Origin) are clickable and can be added to the ban list  
- [x] Users can see a stored history of their previously displayed results from this session  

The following **additional** features are implemented:

- [x] Modern dark UI with gold attribute pills and red ban chips  
- [x] Responsive layout and scrollable history section  
- [x] Environment variable for secure API key  

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='./walkthrough-veni-vici.gif' title='Video Walkthrough' width='500' alt='Walkthrough of Veni-Vici App' />

GIF created with ScreenToGif (Windows)

## Notes

Main challenges were configuring the API key securely with a `.env` file and styling the layout to match the CodePath exemplar.

## License

    Copyright 2025 Louis Miguel Sabaricos
    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at
        http://www.apache.org/licenses/LICENSE-2.0
