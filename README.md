# FaceCheck

A phone web app that recognizes two people (Assaf and Eithan) with a CNN trained in Colab
(MobileNetV2 transfer learning), running on the phone with LiteRT.js.

Hanukkah AI project by Eithan Radensky and Assaf Elias.

Only the app files are here: no photos and no dataset.
`model.tflite` and `labels.json` are our face model: MobileNetV2 transfer learning, 2 people (assaf, eithan), trained in Colab on 6.12.2026.
The model crops the middle of the photo itself (CenterCrop 96x96, then Resizing to 160x160), so the app still sends the whole 160x160 square.
`face_detector.tflite` is Google MediaPipe's BlazeFace short-range face detector (230 KB). The app runs it on the same square first:
our model always picks one of the two people, even for an empty wall, so when no face is found the app shows "not sure".
