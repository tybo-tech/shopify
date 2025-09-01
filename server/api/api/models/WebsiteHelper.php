<?php
class WebsiteHelper
{

    function getCurrentPage($pages, $pageId)
    {
        foreach ($pages as $page) {
            if ($page["slug"] === $pageId)
                return $page;
        }
        return $pages[0];
    }
 
    function mapStyles($elements, $styles)
    {
        // Index the styles array by elementId for faster lookups
        $indexedStyles = array();
        foreach ($styles as $style) {
            $indexedStyles[$style["elementId"]] = $style;
        }

        // Map styles to elements
        foreach ($elements as &$element) {
            $elementId = $element['id'];
            $element["styles"] = isset($indexedStyles[$elementId]) ? $indexedStyles[$elementId] : null;
        }

        return $elements;
    }
    function mapElements($elements, $pageId)
    {
        foreach ($elements as $element) {
            if ($element["parentId"] === $pageId) {
                $body = $element;
                $body['children'] = $this->mapChildren($elements, $body['id']);
                $body["uiId"] = $this->setUiId($body);
            }
        }
        return $body;
    }
    private function mapChildren($elements, $elementId)
    {
        $children = array();

        foreach ($elements as $element) {
            if ($element["parentId"] === $elementId && $element['tag'] !== 'body') {
                $child = $element;
                $child["uiId"] = $this->setUiId($child);
                $child['children'] = $this->mapChildren($elements, $child['id']);
                array_push($children, $child);
            }
        }

        return $children;
    }

    private function setUiId($element)
    {
        return $element["tag"] . '-' . $element["id"];
    }
}
