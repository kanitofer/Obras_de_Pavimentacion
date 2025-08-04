var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2 = new ol.format.GeoJSON();
var features_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2 = format_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.readFeatures(json_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.addFeatures(features_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2);
var lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2, 
                style: style_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2,
                popuplayertitle: 'ASFALTO_HORMIGON_año_2019_132_cuadras_101.622m2',
                interactive: true,
                title: '<img src="styles/legend/ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.png" /> ASFALTO_HORMIGON_año_2019_132_cuadras_101.622m2'
            });
var format_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3 = new ol.format.GeoJSON();
var features_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3 = format_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.readFeatures(json_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.addFeatures(features_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3);
var lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3, 
                style: style_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3,
                popuplayertitle: 'ASFALTO_HORMIGON_año_2018_427_cuadras_374630m2',
                interactive: true,
                title: '<img src="styles/legend/ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.png" /> ASFALTO_HORMIGON_año_2018_427_cuadras_374630m2'
            });
var format_ASFALTO_HORMIGON_ao_2017_427_cuadras_4 = new ol.format.GeoJSON();
var features_ASFALTO_HORMIGON_ao_2017_427_cuadras_4 = format_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.readFeatures(json_ASFALTO_HORMIGON_ao_2017_427_cuadras_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ASFALTO_HORMIGON_ao_2017_427_cuadras_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.addFeatures(features_ASFALTO_HORMIGON_ao_2017_427_cuadras_4);
var lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ASFALTO_HORMIGON_ao_2017_427_cuadras_4, 
                style: style_ASFALTO_HORMIGON_ao_2017_427_cuadras_4,
                popuplayertitle: 'ASFALTO_HORMIGON_año_2017_427_cuadras',
                interactive: true,
                title: '<img src="styles/legend/ASFALTO_HORMIGON_ao_2017_427_cuadras_4.png" /> ASFALTO_HORMIGON_año_2017_427_cuadras'
            });
var format_ASFALTO_HORMIGON_ao_2016_102_cuadras_5 = new ol.format.GeoJSON();
var features_ASFALTO_HORMIGON_ao_2016_102_cuadras_5 = format_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.readFeatures(json_ASFALTO_HORMIGON_ao_2016_102_cuadras_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ASFALTO_HORMIGON_ao_2016_102_cuadras_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.addFeatures(features_ASFALTO_HORMIGON_ao_2016_102_cuadras_5);
var lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ASFALTO_HORMIGON_ao_2016_102_cuadras_5, 
                style: style_ASFALTO_HORMIGON_ao_2016_102_cuadras_5,
                popuplayertitle: 'ASFALTO_HORMIGON_año_2016_102_cuadras',
                interactive: true,
                title: '<img src="styles/legend/ASFALTO_HORMIGON_ao_2016_102_cuadras_5.png" /> ASFALTO_HORMIGON_año_2016_102_cuadras'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.setVisible(true);lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.setVisible(true);lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.setVisible(true);lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2,lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3,lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4,lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5];
lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.set('fieldAliases', {'Name': 'Name', 'Fecha': 'Fecha', 'Tramo': 'Tramo', 'Barrio': 'Barrio', 'Largo': 'Largo', 'Ancho': 'Ancho', 'm2': 'm2', 'Cuadras': 'Cuadras', });
lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.set('fieldAliases', {'Name': 'Name', 'Fecha': 'Fecha', 'Tramo': 'Tramo', 'Barrio': 'Barrio', 'Largo': 'Largo', 'Ancho': 'Ancho', 'm2': 'm2', 'cuadras': 'cuadras', });
lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.set('fieldAliases', {'Name': 'Name', 'Fecha': 'Fecha', 'Tramo': 'Tramo', 'Barrio': 'Barrio', });
lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.set('fieldAliases', {'Name': 'Name', 'Fecha': 'Fecha', 'Tramo': 'Tramo', 'Barrio': 'Barrio', });
lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.set('fieldImages', {'Name': 'TextEdit', 'Fecha': 'TextEdit', 'Tramo': 'TextEdit', 'Barrio': 'TextEdit', 'Largo': 'TextEdit', 'Ancho': 'TextEdit', 'm2': 'TextEdit', 'Cuadras': 'TextEdit', });
lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.set('fieldImages', {'Name': 'TextEdit', 'Fecha': 'TextEdit', 'Tramo': 'TextEdit', 'Barrio': 'TextEdit', 'Largo': 'TextEdit', 'Ancho': 'TextEdit', 'm2': 'TextEdit', 'cuadras': 'TextEdit', });
lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.set('fieldImages', {'Name': 'TextEdit', 'Fecha': 'TextEdit', 'Tramo': 'TextEdit', 'Barrio': 'TextEdit', });
lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.set('fieldImages', {'Name': 'TextEdit', 'Fecha': 'TextEdit', 'Tramo': 'TextEdit', 'Barrio': 'TextEdit', });
lyr_ASFALTO_HORMIGON_ao_2019_132_cuadras_101622m2_2.set('fieldLabels', {'Name': 'header label - always visible', 'Fecha': 'inline label - visible with data', 'Tramo': 'header label - visible with data', 'Barrio': 'inline label - visible with data', 'Largo': 'hidden field', 'Ancho': 'hidden field', 'm2': 'hidden field', 'Cuadras': 'hidden field', });
lyr_ASFALTO_HORMIGON_ao_2018_427_cuadras_374630m2_3.set('fieldLabels', {'Name': 'inline label - visible with data', 'Fecha': 'inline label - visible with data', 'Tramo': 'inline label - visible with data', 'Barrio': 'inline label - visible with data', 'Largo': 'hidden field', 'Ancho': 'hidden field', 'm2': 'hidden field', 'cuadras': 'hidden field', });
lyr_ASFALTO_HORMIGON_ao_2017_427_cuadras_4.set('fieldLabels', {'Name': 'inline label - visible with data', 'Fecha': 'inline label - visible with data', 'Tramo': 'inline label - visible with data', 'Barrio': 'inline label - visible with data', });
lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.set('fieldLabels', {'Name': 'inline label - visible with data', 'Fecha': 'inline label - visible with data', 'Tramo': 'inline label - visible with data', 'Barrio': 'inline label - visible with data', });
lyr_ASFALTO_HORMIGON_ao_2016_102_cuadras_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});